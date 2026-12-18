/* Thử thách (tab riêng): thử thách hằng ngày, gợi ý, luyện thông minh, sổ tay lỗi sai, đề kiểm tra. Thêm: cửa hàng, xếp hạng, phụ huynh */
(function () {
const { h } = EN;

const back = (href = "#/challenge", text = "← Thử thách") => h("a", { class: "back", href }, text);
const grade = () => EN.gradeNo();
const subjInfo = (k) => (k === "en" ? { name: "Tiếng Anh", icon: "🗣️" } : EN.SUBJ[k]);
const dec = (n) => String(n).replace(".", ",");

/* ================= Tab "Thử thách" ================= */
EN.routes.challenge = (root) => {
  const S = EN.S, g = grade();
  const done = S.daily.date === EN.dateStr(), due = EN.mistakesDue(g).length;
  const goal = S.set.goal, today = EN.todayCount();

  root.append(h("h2", {}, "🎯 Thử thách"),
    h("p", { class: "muted" }, "Làm thử thách mỗi ngày để nhận sao và giữ chuỗi ngày học nhé!"));
  root.append(h("a", { class: "daily" + (done ? " done" : ""), href: "#/daily" },
    h("span", { class: "dicon" }, done ? "✅" : "🎯"),
    h("div", { class: "sbody" }, h("b", {}, done ? "Đã xong thử thách hôm nay" : "Thử thách hôm nay"),
      h("small", {}, done ? "Mai quay lại nhận thử thách mới nhé!" : "5 câu nhiều môn · nhận thêm 5 ⭐")),
    h("span", { class: "chev", "aria-hidden": "true" }, "›")));
  root.append(h("div", { class: "card goalcard" },
    h("div", { class: "row between" }, h("b", {}, "Mục tiêu hôm nay"), h("span", { class: "muted" }, `${Math.min(today, goal)}/${goal} lượt luyện${today >= goal ? " ✅" : ""}`)),
    EN.progressBar(today, goal)));

  const sg = EN.suggestionCard && EN.suggestionCard();
  if (sg) root.append(sg);

  const tiles = [];
  if (g) tiles.push(["#/smart", "🧠", "Luyện thông minh", "Máy chọn câu em còn yếu"]);
  tiles.push(["#/mistakes", "📒", "Sổ tay lỗi sai", due ? `${due} câu cần ôn` : "Chưa có câu cần ôn"],
    ["#/homework", "📥", "Bài của cô", "Đưa đề lên làm trắc nghiệm"],
    ["#/exam", "📝", "Đề kiểm tra", "Thi thử, có bấm giờ"]);
  root.append(h("h3", {}, "Luyện tập"),
    h("div", { class: "grid more" }, tiles.map(([href, icon, title, sub]) =>
      h("a", { class: "tile", href }, h("div", { class: "emoji" }, icon), h("b", {}, title), h("small", {}, sub)))));
};

/* ================= Tab "Thêm" ================= */
EN.routes.more = (root) => {
  const profiles = EN.profiles.list.length;
  const items = [
    ["#/shop", "🛍️", "Cửa hàng", `${EN.balance()} ⭐ đang có`],
    ["#/homework", "📥", "Bài của cô", "Đưa đề lên làm trắc nghiệm"],
    ["#/leaderboard", "🏆", "Bảng xếp hạng", profiles > 1 ? "Thi đua cùng các bạn" : "Thêm bạn để thi đua"],
    ["#/parent", "👪", "Dành cho phụ huynh", "Báo cáo học tập"],
    ["#/guide", "📘", "Hướng dẫn cho phụ huynh", "Cách dùng ứng dụng"],
    ["#/words", "📖", "Danh sách từ vựng", "Tra từ tiếng Anh"]
  ];
  root.append(h("h2", {}, "🎁 Thêm"),
    h("div", { class: "grid more" }, items.map(([href, icon, title, sub]) =>
      h("a", { class: "tile", href }, h("div", { class: "emoji" }, icon), h("b", {}, title), h("small", {}, sub)))));
};

/* ================= Thử thách hằng ngày ================= */
function dailyQuestions() {
  const g = grade(), level = EN.S.level;
  if (!g) return EN.enQuestions(level, 5);
  const subs = EN.shuffle(["en", ...EN.subjectsFor(g)]), out = [];
  for (let i = 0; out.length < 5 && i < 24; i++) {
    const s = subs[i % subs.length];
    const q = s === "en" ? EN.enQuestions(level, 1) : EN.mixQuestions(s, g, 1);
    if (q.length) out.push(q[0]);
  }
  return out;
}

EN.routes.daily = (root) => {
  const S = EN.S, today = EN.dateStr();
  const start = (bonus) => {
    root.textContent = "";
    const qs = dailyQuestions();
    if (qs.length < 3) return root.append(back(), h("p", { class: "notice" }, "Chưa đủ câu hỏi cho thử thách hôm nay."));
    EN.runQuestions(root, {
      title: "🎯 Thử thách hôm nay", qs, listHref: "#/challenge", listText: "← Thử thách", again: () => start(false),
      onDone: ({ right }) => {
        if (!bonus) return null;
        const b = right >= 3 ? 5 : 2;
        S.daily = { date: today, done: S.daily.done + 1 };
        EN.addStars(b);
        EN.checkBadges();
        return h("div", { class: "bonus" }, `🎁 Thưởng thử thách: +${b} ⭐`);
      }
    });
  };
  if (S.daily.date === today) {
    return root.append(back(), h("section", { class: "card center" },
      h("div", { class: "emoji big" }, "✅"), h("h2", {}, "Em đã hoàn thành thử thách hôm nay!"),
      h("p", { class: "muted" }, `Tổng cộng em đã hoàn thành ${S.daily.done} thử thách. Mai quay lại nhận thử thách mới nhé!`),
      h("div", { class: "row center" },
        h("button", { class: "btn", type: "button", onclick: () => start(false) }, "Chơi thêm (không tính thưởng)"),
        h("a", { class: "btn ghost", href: "#/challenge" }, "Thử thách"))));
  }
  start(true);
};

/* ================= Sổ tay lỗi sai ================= */
EN.routes.mistakes = (root) => {
  const S = EN.S, g = grade();
  const all = S.mistakes.filter((m) => !g || m.g === g || m.g === 0);
  const due = EN.mistakesDue(g);
  const go = (list) => {
    root.textContent = "";
    EN.runQuestions(root, {
      title: "📒 Ôn lại câu đã sai", qs: EN.mistakeQuestions(list.slice(0, 10)), listHref: "#/challenge", listText: "← Thử thách",
      onDone: ({ right, n }) => h("p", { class: "muted" }, right === n ? "Tất cả đã nhớ! Những câu đúng sẽ dần biến khỏi sổ tay." : "Câu nào còn sai sẽ quay lại sớm để em ôn.")
    });
  };
  root.append(back(), h("h2", {}, "📒 Sổ tay lỗi sai"),
    h("p", { class: "muted" }, "Những câu em làm sai được lưu lại và nhắc ôn theo lịch. Làm đúng 3 lần là câu đó ra khỏi sổ."),
    h("section", { class: "card center" },
      h("div", { class: "emoji big" }, due.length ? "📒" : "🌟"),
      h("h3", {}, due.length ? `${due.length} câu cần ôn hôm nay` : "Hôm nay không có câu nào cần ôn"),
      h("p", { class: "muted" }, `Trong sổ tay hiện có ${all.length} câu.`),
      h("div", { class: "row center" },
        due.length > 0 && h("button", { class: "btn", type: "button", onclick: () => go(due) }, "Bắt đầu ôn"),
        all.length > due.length && h("button", { class: "btn ghost", type: "button", onclick: () => go(EN.shuffle(all)) }, "Ôn cả những câu chưa đến hạn"))));
  const bySubj = {};
  for (const m of all) bySubj[m.subj] = (bySubj[m.subj] || 0) + 1;
  if (all.length) root.append(h("h3", {}, "Theo môn"), h("div", { class: "chips" },
    Object.entries(bySubj).map(([k, n]) => h("span", { class: "chip" }, `${subjInfo(k).icon} ${subjInfo(k).name}: ${n}`))));
};

/* ================= Đề kiểm tra ================= */
const PARTS = [["hk1", "Học kì 1"], ["hk2", "Học kì 2"], ["all", "Cả năm"]];
const fmtTime = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };

EN.routes.exam = (root) => {
  const g = grade(), S = EN.S, level = S.level;
  const subjects = ["en", ...(g ? EN.subjectsFor(g) : [])];
  let subj = subjects[0], part = "all";
  const box = h("div");
  root.append(back(), h("h2", {}, "📝 Đề kiểm tra"), box);

  function setup() {
    box.textContent = "";
    const hist = S.exams.filter((e) => e.subj === subj).slice(-3).reverse();
    box.append(
      h("p", { class: "muted" }, "Đề 20 câu, làm trong 20 phút. Em chỉ xem đáp án sau khi nộp bài."),
      h("h3", {}, "Môn thi"),
      h("div", { class: "chips" }, subjects.map((k) => h("button", { class: "pill", type: "button", "aria-pressed": String(k === subj), onclick: () => { subj = k; setup(); } }, `${subjInfo(k).icon} ${subjInfo(k).name}`))),
      h("h3", {}, "Phạm vi"),
      h("div", { class: "chips" }, PARTS.map(([v, t]) => h("button", { class: "pill", type: "button", "aria-pressed": String(v === part), onclick: () => { part = v; setup(); } }, t))),
      hist.length > 0 && h("div", { class: "card" }, h("b", {}, "Các lần thi gần đây"),
        hist.map((e) => h("div", { class: "row between item" }, h("span", {}, `${e.date} · ${(PARTS.find((p) => p[0] === e.part) || [0, ""])[1]}`), h("b", {}, `${dec(e.score)} điểm`)))),
      h("div", { class: "row center" }, h("button", { class: "btn", type: "button", onclick: start }, "▶ Bắt đầu làm bài")));
  }

  function start() {
    const o = { part };
    const qs = subj === "en" ? EN.enQuestions(level, 20, o) : EN.mixQuestions(subj, g, 20, o);
    if (qs.length < 5) return EN.toast("Chưa đủ câu hỏi cho đề này, hãy chọn phạm vi khác.");
    run(qs);
  }

  function run(qs) {
    const n = qs.length, limit = 20 * 60 * 1000, t0 = Date.now(), alive = EN.alive();
    const ans = Array(n).fill(null);
    let i = 0, over = false;
    const timer = h("span", { class: "timer", role: "timer" }, fmtTime(limit));
    const tick = setInterval(() => {
      if (!alive() || over) return clearInterval(tick);
      const left = limit - (Date.now() - t0);
      timer.textContent = fmtTime(left);
      timer.classList.toggle("low", left < 120000);
      if (left <= 0) { clearInterval(tick); submit(true); }
    }, 1000);

    function draw() {
      box.textContent = "";
      const q = qs[i], numeric = /^-?\d+([.,]\d+)?$/.test(EN.canon(q.answer));
      const nav = h("div", { class: "qnav" }, qs.map((_, k) =>
        h("button", { type: "button", class: (k === i ? "cur " : "") + (ans[k] != null ? "ans" : ""), "aria-label": `Câu ${k + 1}`, onclick: () => { i = k; draw(); } }, String(k + 1))));
      box.append(h("div", { class: "row between" }, h("b", {}, `Câu ${i + 1}/${n}`), timer), nav);
      if (q.passage) box.append(h("section", { class: "card passage" }, h("h3", {}, q.passage.title), h("p", {}, q.passage.text), EN.speakBtn(q.passage.text, "🔊 Nghe đọc", false, "vi")));
      box.append(h("section", { class: "card qcard" },
        q.emoji && h("div", { class: "emoji big" }, q.emoji),
        q.visual && h("div", { class: "visual" }, q.visual),
        h("div", { class: "qtext" }, EN.rich(q.text)),
        q.say && h("div", { class: "row center" }, EN.speakBtn(q.say, "🔊 Nghe", false, q.lang || "vi"))));
      if (q.choices) {
        const opts = h("div", { class: "options" }, q.choices.map((c) => {
          const b = h("button", { class: "btn opt" + (ans[i] === c ? " sel" : ""), type: "button", "aria-pressed": String(ans[i] === c), onclick: () => {
            ans[i] = c;
            [...opts.children].forEach((el, k) => { const on = q.choices[k] === c; el.classList.toggle("sel", on); el.setAttribute("aria-pressed", String(on)); });
            nav.children[i].classList.add("ans");
          } }, EN.rich(c));
          return b;
        }));
        box.append(opts);
      } else {
        const input = h("input", { class: "input", type: "text", autocomplete: "off", autocapitalize: "none", spellcheck: "false", inputmode: numeric ? "decimal" : "text",
          "aria-label": "Đáp án", value: ans[i] || "", oninput: () => { ans[i] = input.value.trim() || null; nav.children[i].classList.toggle("ans", ans[i] != null); } });
        box.append(h("div", { class: "row center" }, input, q.unit && h("span", { class: "unit" }, q.unit)));
      }
      box.append(h("div", { class: "row center" },
        h("button", { class: "btn ghost", type: "button", disabled: i === 0, onclick: () => { i--; draw(); } }, "◀ Câu trước"),
        h("button", { class: "btn ghost", type: "button", disabled: i === n - 1, onclick: () => { i++; draw(); } }, "Câu sau ▶")),
        h("div", { class: "row center" }, h("button", { class: "btn good", type: "button", onclick: () => submit(false) }, "📤 Nộp bài")));
    }

    function submit(auto) {
      if (over) return;
      const blank = ans.filter((a) => a == null).length;
      if (!auto && blank && !confirm(`Còn ${blank} câu chưa làm. Em muốn nộp bài luôn không?`)) return;
      over = true;
      clearInterval(tick);
      const used = Math.min(Date.now() - t0, limit);
      const marks = qs.map((q, k) => ans[k] != null && EN.isRight(q, ans[k]));
      qs.forEach((q, k) => { EN.reward(marks[k], q.tag); EN.noteAnswer(q, marks[k]); });
      const right = marks.filter(Boolean).length;
      const score = Math.round((right / n) * 100) / 10;
      S.exams.push({ date: EN.dateStr(), subj, part, score, n, ms: used });
      if (S.exams.length > 30) S.exams.shift();
      EN.checkBadges();
      const st = EN.starsFor(score * 10);
      const verdict = score >= 9 ? "Xuất sắc!" : score >= 8 ? "Giỏi lắm!" : score >= 6.5 ? "Khá tốt!" : score >= 5 ? "Đạt yêu cầu, cố gắng thêm nhé." : "Cần luyện thêm, em đừng nản nhé!";
      box.textContent = "";
      box.append(h("section", { class: "card center" },
        h("div", { class: "emoji big" }, score >= 9 ? "🏆" : score >= 6.5 ? "👍" : "💪"),
        h("div", { class: "score" }, `${dec(score)}`, h("small", {}, " / 10")),
        h("div", { class: "stars big on" }, EN.starsText(st)),
        h("p", {}, `${right}/${n} câu đúng · ${auto ? "hết giờ" : "thời gian " + fmtTime(used)}`),
        h("p", {}, verdict),
        h("div", { class: "row center" },
          h("button", { class: "btn", type: "button", onclick: setup }, "Làm đề khác"),
          h("a", { class: "btn ghost", href: "#/mistakes" }, "📒 Sổ tay lỗi sai"))));
      const bad = qs.map((q, k) => [q, k]).filter(([, k]) => !marks[k]);
      if (bad.length) box.append(h("div", { class: "card list" }, h("h3", {}, "Xem lại các câu chưa đúng"),
        bad.map(([q, k]) => h("div", { class: "item" },
          h("div", {}, `Câu ${k + 1}: `, EN.rich(q.text)),
          h("div", { class: "muted" }, ans[k] != null ? `Em trả lời: ${ans[k]}` : "Em chưa trả lời"),
          h("b", {}, ["Đáp án: ", EN.rich(q.answer), q.unit ? " " + q.unit : ""]),
          q.explain && h("div", { class: "muted" }, EN.rich(q.explain))))));
    }
    draw();
  }
  setup();
};
})();
