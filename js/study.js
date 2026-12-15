/* Toán & Tiếng Việt: danh sách chủ đề, phiên luyện tập, đọc hiểu, tập làm văn */
(function () {
const { h, shuffle } = EN;

const SUBJ = {
  math: { name: "Toán", icon: "🔢", cls: "s-math", sub: "Luyện tính, giải toán theo chương trình mới", bank: () => (window.MATH || {}).grades || {} },
  vi: { name: "Tiếng Việt", icon: "📚", cls: "s-vi", sub: "Chính tả, từ và câu, đọc hiểu, tập làm văn", bank: () => (window.VI || {}).grades || {} }
};
EN.SUBJ = SUBJ;
EN.topicsOf = (subj, g) => ((SUBJ[subj].bank()[g] || {}).topics) || [];
const key = (subj, g, id) => `${subj}:${g}:${id}`;
const stars = (n) => "★".repeat(n) + "☆".repeat(3 - n);
EN.subjProgress = (subj, g) => {
  const ts = EN.topicsOf(subj, g);
  return { total: ts.length, done: ts.filter((t) => (EN.S.prog[key(subj, g, t.id)] || { best: 0 }).best >= 50).length };
};

/* Phân số viết {a/b} được vẽ thành phân số thật */
const rich = (text) => String(text).split(/(\{\d+\/\d+\})/).map((p) => {
  const m = /^\{(\d+)\/(\d+)\}$/.exec(p);
  return m ? h("span", { class: "frac" }, h("span", {}, m[1]), h("span", {}, m[2])) : p;
});

/* Chuẩn hoá đáp án: số (bỏ dấu cách ngăn nhóm, chấp nhận , hoặc .), phân số, hoặc chữ */
const NUM = /^-?\d+([.,]\d+)?$/, FRAC = /^-?\d+\/\d+$/;
function canon(s) {
  let t = String(s).normalize("NFC").trim().toLowerCase().replace(/[{}]/g, "");
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "");
  const c = t.replace(/\s+/g, "");
  if (NUM.test(c)) return String(parseFloat(c.replace(",", ".")));
  if (FRAC.test(c)) return c;
  return t.replace(/\s+/g, " ").replace(/[.!?]+$/, "");
}
const isRight = (q, val) => [q.answer, ...(q.alts || [])].some((a) => canon(a) === canon(val));

const back = (href, text) => h("a", { class: "back", href }, text);
const notice = (root, title, text) => root.append(h("section", { class: "card center" }, h("div", { class: "emoji" }, "🙂"), h("h2", {}, title), h("p", {}, text), h("p", {}, back("#/home", "← Về trang chủ"))));

/* ================= Danh sách chủ đề của một môn ================= */
function subjectHome(root, subj) {
  const S = EN.S, cfg = SUBJ[subj], g = EN.gradeNo();
  root.append(back("#/home", "← Trang chủ"));
  if (!g) return notice(root, `${cfg.name} dành cho Bé lớp 1–5`, "Hãy chọn một lớp ở trang chủ nhé.");
  const ts = EN.topicsOf(subj, g);
  if (!ts.length) return notice(root, "Sắp có rồi!", `Nội dung ${cfg.name} lớp ${g} đang được chuẩn bị.`);
  const tab = S.tab[subj] === "adv" ? "adv" : "basic";
  const list = ts.filter((t) => !!t.adv === (tab === "adv"));
  const setTab = (v) => { S.tab[subj] = v; EN.save(); root.textContent = ""; subjectHome(root, subj); };

  root.append(h("section", { class: `banner ${cfg.cls}` }, h("div", { class: "bicon" }, cfg.icon),
    h("div", {}, h("h1", {}, `${cfg.name} lớp ${g}`), h("p", {}, cfg.sub))));
  root.append(h("div", { class: "seg", role: "tablist" },
    [["basic", "📘 Cơ bản"], ["adv", "🚀 Nâng cao"]].map(([v, t]) =>
      h("button", { type: "button", role: "tab", "aria-selected": String(tab === v), onclick: () => setTab(v) }, t))));
  root.append(h("p", { class: "muted" }, tab === "adv" ? "Bài khó hơn cho bạn muốn thử thách. Cố lên nhé!" : "Các chủ đề bám sát chương trình trên lớp."));

  const mixable = list.filter((t) => subj === "math" || (t.kind || "quiz") === "quiz");
  const grid = h("div", { class: "topics" });
  if (mixable.length > 1)
    grid.append(h("a", { class: `topic mixed ${cfg.cls}`, href: `#/learn/${subj}~mix~${tab}` },
      h("div", { class: "ticon" }, "🎲"), h("div", { class: "tbody" }, h("b", {}, "Luyện tổng hợp"), h("small", {}, "10 câu từ nhiều chủ đề"))));
  for (const t of list) {
    const c = S.prog[key(subj, g, t.id)], st = c ? EN.starsFor(c.best) : 0;
    grid.append(h("a", { class: "topic", href: `#/learn/${subj}~${t.id}`, "aria-label": `${t.name}, ${st} trên 3 sao` },
      h("div", { class: "ticon" }, t.icon),
      h("div", { class: "tbody" }, h("b", {}, t.name), h("small", {}, t.desc || ""),
        h("span", { class: "stars" + (st ? " on" : "") }, stars(st) + (c ? ` · ${c.n} lần` : "")))));
  }
  root.append(grid);
}
EN.routes.math = (root) => subjectHome(root, "math");
EN.routes.vi = (root) => subjectHome(root, "vi");

/* ================= Tạo câu hỏi cho một phiên ================= */
const fromItem = (it) => it.choices
  ? { text: it.q, choices: shuffle(it.choices), answer: it.choices[it.a], explain: it.explain, say: it.say, emoji: it.emoji }
  : { text: it.q, answer: it.answer, alts: it.alts, explain: it.explain, say: it.say, emoji: it.emoji };

function mathQuestions(topics, n) {
  const out = [], seen = new Set();
  for (let tries = 0; out.length < n && tries < n * 12; tries++) {
    const q = topics[Math.floor(Math.random() * topics.length)].gen();
    if (!seen.has(q.text)) { seen.add(q.text); out.push(q); }
  }
  while (out.length < n) out.push(topics[Math.floor(Math.random() * topics.length)].gen());
  return out;
}

/* ================= Phiên luyện tập ================= */
function runQuestions(root, o) {
  const box = h("div"), qs = o.qs;
  root.append(back(o.listHref, o.listText), h("h2", {}, o.title), box);
  let i = 0, right = 0;
  const wrong = [];

  function result() {
    box.textContent = "";
    const pct = Math.round((right / qs.length) * 100), st = EN.starsFor(pct);
    EN.recordProg(o.progKey, pct);
    box.append(h("section", { class: "card center" },
      h("div", { class: "emoji big" }, st === 3 ? "🏆" : st >= 1 ? "👍" : "💪"),
      h("h2", {}, `${right}/${qs.length} câu đúng`),
      h("div", { class: "stars big on" }, stars(st)),
      h("p", {}, st === 3 ? "Xuất sắc! Em làm rất tốt." : st >= 1 ? "Khá lắm, luyện thêm một lần nữa nhé!" : "Đừng nản, mỗi lần làm là một lần giỏi hơn!"),
      wrong.length > 0 && h("div", { class: "list" }, h("h3", {}, "Những câu cần xem lại"),
        wrong.map((q) => h("div", { class: "item" }, h("div", {}, rich(q.text)), h("b", {}, ["Đáp án: ", rich(q.answer), q.unit ? " " + q.unit : ""]),
          q.explain && h("div", { class: "muted" }, rich(q.explain))))),
      h("div", { class: "row center" },
        h("button", { class: "btn", type: "button", onclick: () => { root.textContent = ""; o.again(); } }, "Làm lại"),
        h("a", { class: "btn ghost", href: o.listHref }, o.listText.replace("← ", "")))));
  }

  function show() {
    box.textContent = "";
    if (i >= qs.length) return result();
    const q = qs[i], numeric = NUM.test(canon(q.answer));
    let locked = false;
    const fb = h("div", { class: "fb", "aria-live": "polite" });
    const next = h("button", { class: "btn", type: "button", hidden: true, onclick: () => { i++; show(); } }, i + 1 === qs.length ? "Xem kết quả" : "Câu tiếp ➜");
    const finish = (ok, given) => {
      if (locked) return;
      locked = true;
      EN.reward(ok);
      if (ok) right++; else wrong.push(q);
      fb.className = "fb " + (ok ? "good" : "bad");
      fb.append(...[
        h("b", {}, ok ? "✅ Chính xác!" : ["❌ Đáp án đúng: ", rich(q.answer), q.unit ? " " + q.unit : ""]),
        !ok && given && h("div", { class: "muted" }, `Em trả lời: ${given}`),
        q.explain && h("div", { class: "explain" }, rich(q.explain))
      ].filter(Boolean));
      next.hidden = false; next.focus();
    };

    box.append(EN.progressBar(i, qs.length), h("p", { class: "muted" }, `Câu ${i + 1}/${qs.length}`));
    if (o.passage) box.append(h("section", { class: "card passage" }, h("h3", {}, o.passage.title), h("p", {}, o.passage.text),
      EN.speakBtn(o.passage.text, "🔊 Nghe đọc", false, "vi")));
    box.append(h("section", { class: "card qcard" },
      q.emoji && h("div", { class: "emoji big" }, q.emoji),
      q.visual && h("div", { class: "visual" }, q.visual),
      h("div", { class: "qtext" }, rich(q.text)),
      q.say && h("div", { class: "row center" }, EN.speakBtn(q.say, "🔊 Nghe", false, "vi"))));

    if (q.choices) {
      const opts = h("div", { class: "options" }, q.choices.map((c) => {
        const b = h("button", { class: "btn opt", type: "button", onclick: () => {
          if (locked) return;
          const ok = isRight(q, c);
          b.classList.add(ok ? "good" : "bad");
          if (!ok) [...opts.children].forEach((el, k) => { if (isRight(q, q.choices[k])) el.classList.add("good"); });
          finish(ok);
        } }, rich(c));
        return b;
      }));
      box.append(opts, fb, next);
    } else {
      const input = h("input", { class: "input", type: "text", autocomplete: "off", autocapitalize: "none", spellcheck: "false",
        inputmode: numeric ? "decimal" : "text", "aria-label": "Đáp án" });
      box.append(h("form", { class: "row center", onsubmit: (e) => {
        e.preventDefault();
        const v = input.value.trim();
        if (locked) return;
        if (!v) { input.focus(); return; }
        input.disabled = true;
        finish(isRight(q, v), v);
      } }, input, q.unit && h("span", { class: "unit" }, q.unit), h("button", { class: "btn", type: "submit" }, "Kiểm tra")), fb, next);
      input.focus();
    }
  }
  show();
}

/* ================= Tập làm văn (có hướng dẫn, không chấm điểm) ================= */
function runWrite(root, o) {
  const prompts = shuffle(o.topic.prompts), box = h("div");
  root.append(back(o.listHref, o.listText), h("h2", {}, `${o.topic.icon} ${o.topic.name}`), box);
  let i = 0;
  const det = (label, body) => h("details", { class: "hint-box" }, h("summary", {}, label), body);

  function show() {
    box.textContent = "";
    const p = prompts[i % prompts.length];
    let done = false;
    box.append(
      h("section", { class: "card" }, h("h3", {}, p.title), h("p", { class: "qtext" }, p.ask)),
      det("💡 Gợi ý", h("ul", {}, p.tips.map((x) => h("li", {}, x)))),
      det("🗂️ Dàn ý", h("ol", {}, p.outline.map((x) => h("li", {}, x)))),
      h("textarea", { class: "input area", rows: "7", placeholder: "Em viết bài của em ở đây…", "aria-label": "Bài viết của em" }),
      det("📄 Bài mẫu (xem sau khi viết xong nhé)", h("div", {}, h("p", { class: "sample" }, p.sample), EN.speakBtn(p.sample, "🔊 Nghe đọc", false, "vi"))),
      h("div", { class: "row center" },
        h("button", { class: "btn good", type: "button", onclick: () => {
          if (done) return;
          done = true;
          EN.reward(true);
          EN.recordProg(o.progKey, 100);
          EN.toast("🌟 Giỏi lắm! Em đã hoàn thành bài viết.");
        } }, "✅ Em viết xong rồi"),
        h("button", { class: "btn ghost", type: "button", onclick: () => { i++; show(); } }, "Đề khác ➜")));
  }
  show();
}

/* ================= Route luyện tập: #/learn/<môn>~<chủ đề | mix>~<cơ bản|nâng cao> ================= */
EN.routes.learn = (root, arg = "") => {
  const [subj, id, tab] = arg.split("~"), cfg = SUBJ[subj], g = EN.gradeNo();
  if (!cfg || !g) return notice(root, "Chưa chọn lớp", "Hãy chọn một lớp ở trang chủ nhé.");
  const ts = EN.topicsOf(subj, g);
  const listHref = `#/${subj}`, listText = `← ${cfg.name} lớp ${g}`;
  const base = { listHref, listText };

  if (id === "mix") {
    const pool = ts.filter((t) => !!t.adv === (tab === "adv") && (subj === "math" || (t.kind || "quiz") === "quiz"));
    if (!pool.length) return notice(root, "Chưa có bài", "Chủ đề này đang được chuẩn bị.");
    const build = () => subj === "math" ? mathQuestions(pool, 10)
      : shuffle(pool.flatMap((t) => t.items)).slice(0, 10).map(fromItem);
    const start = () => runQuestions(root, { ...base, title: `🎲 Tổng hợp ${tab === "adv" ? "nâng cao" : "cơ bản"}`, qs: build(), progKey: key(subj, g, "mix-" + tab), again: start });
    return start();
  }

  const t = ts.find((x) => x.id === id);
  if (!t) return notice(root, "Không tìm thấy chủ đề", "Hãy quay lại danh sách và chọn lại nhé.");
  const progKey = key(subj, g, t.id), title = `${t.icon} ${t.name}`;
  if (t.kind === "write") return runWrite(root, { ...base, topic: t, progKey });
  if (t.kind === "read") {
    let last = -1;
    const start = () => {
      let k;
      do { k = Math.floor(Math.random() * t.passages.length); } while (k === last && t.passages.length > 1);
      last = k;
      const p = t.passages[k];
      runQuestions(root, { ...base, title, passage: p, qs: p.qs.map(fromItem), progKey, again: start });
    };
    return start();
  }
  const start = () => runQuestions(root, { ...base, title,
    qs: subj === "math" ? mathQuestions([t], 10) : shuffle(t.items).slice(0, 10).map(fromItem), progKey, again: start });
  start();
};
})();
