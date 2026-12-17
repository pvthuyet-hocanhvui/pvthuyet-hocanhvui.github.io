/* Luyện thông minh: chọn câu hỏi theo điểm yếu của bé và gợi ý "hôm nay nên làm gì".
 * Dựa trên số lần đúng/sai theo từng chủ đề (S.weak), sổ lỗi sai đến hạn và thẻ từ vựng đến hạn ôn. Không cần máy chủ. */
(function () {
const { h, shuffle } = EN;
const key = EN.subjKey;
const pct = (n) => Math.round(n * 100);

// Chủ đề dạng câu hỏi (Toán sinh đề, các môn khác trắc nghiệm) của lớp g kèm kết quả đã làm
function topicStats(g) {
  const out = [];
  for (const subj of EN.subjectsFor(g)) for (const t of EN.topicsOf(subj, g)) {
    if (!(subj === "math" || (t.kind || "quiz") === "quiz")) continue;
    const w = EN.S.weak[key(subj, g, t.id)] || { n: 0, ok: 0 };
    out.push({ subj, t, n: w.n, ok: w.ok, acc: w.n ? w.ok / w.n : null, adv: !!t.adv });
  }
  return out;
}
// Chủ đề nâng cao chỉ mở khi các chủ đề cơ bản của môn đã làm khá tốt
function mastered(stats, subj) {
  const b = stats.filter((s) => s.subj === subj && !s.adv);
  const n = b.reduce((a, s) => a + s.n, 0), ok = b.reduce((a, s) => a + s.ok, 0);
  return n >= 20 && ok / n >= 0.8;
}
// Trọng số chọn chủ đề: chủ đề làm sai nhiều và chủ đề chưa làm được ưu tiên hơn
function weight(s) {
  if (!s.n) return 0.45;
  if (s.n < 6) return 0.5 + (1 - s.acc) * 0.3;
  return (1 - s.acc) + 0.1;
}
function pickWeighted(list, w) {
  const total = w.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < list.length; i++) { r -= w[i]; if (r <= 0) return i; }
  return list.length - 1;
}

function plan(g, n = 10) {
  const all = topicStats(g);
  const open = all.filter((s) => !s.adv || mastered(all, s.subj));
  const mist = EN.mistakesDue(g).slice(0, 3);
  const qs = EN.mistakeQuestions(mist);
  const need = n - qs.length, cnt = new Map();
  for (let guard = 0, got = 0; got < need && guard < 400; guard++) {
    const i = pickWeighted(open, open.map(weight));
    const s = open[i];
    if ((cnt.get(s) || 0) >= 3) continue;
    cnt.set(s, (cnt.get(s) || 0) + 1); got++;
  }
  for (const [s, c] of cnt) qs.push(...EN.topicQuestions(s.subj, g, s.t, c));
  const focus = open.filter((s) => s.n >= 3 && s.acc < 0.75).sort((a, b) => a.acc - b.acc).slice(0, 3);
  return { qs: shuffle(qs).slice(0, n), focus, mist: mist.length, unseen: open.filter((s) => !s.n).length };
}

/* ----- Gợi ý "hôm nay nên làm gì" ----- */
EN.suggestions = () => {
  const S = EN.S, g = EN.gradeNo(), out = [];
  if (g) {
    const mist = EN.mistakesDue(g).length;
    if (mist) out.push({ icon: "📒", title: `Ôn ${mist} câu đã làm sai`, sub: "Làm lại để nhớ lâu hơn", href: "#/mistakes" });
    const all = topicStats(g);
    const weak = all.filter((s) => s.n >= 4 && s.acc < 0.7).sort((a, b) => a.acc - b.acc)[0];
    if (weak) out.push({ icon: "🎯", title: `Luyện lại: ${weak.t.name}`, sub: `${EN.SUBJ[weak.subj].name} · đúng ${pct(weak.acc)}%`, href: `#/learn/${weak.subj}~${weak.t.id}` });
    const open = all.filter((s) => !s.n && !s.adv);
    if (open.length && out.length < 3) { const s = open[0]; out.push({ icon: "🌱", title: `Thử chủ đề mới: ${s.t.name}`, sub: EN.SUBJ[s.subj].name, href: `#/learn/${s.subj}~${s.t.id}` }); }
    out.push({ icon: "🧠", title: "Luyện thông minh 10 câu", sub: "Máy chọn câu theo chỗ em còn yếu", href: "#/smart" });
  }
  const level = S.level, words = EN.words(level), due = EN.dueCount(words);
  if (due) out.push({ icon: "🃏", title: `Ôn ${due} thẻ từ vựng`, sub: "Đến hạn ôn theo lịch", href: "#/flash" });
  const ew = Object.entries(S.weak).filter(([k, w]) => k.startsWith(`en:${level}:`) && w.n >= 5 && w.ok / w.n < 0.7)
    .sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n)[0];
  if (ew) {
    const tid = ew[0].split(":")[2], tp = EN.levelById(level).topics.find((t) => t.id === tid);
    if (tp) out.push({ icon: "🗣️", title: `Tiếng Anh: ôn chủ đề ${tp.name}`, sub: `đúng ${pct(ew[1].ok / ew[1].n)}%`, go: () => { S.topic = tid; EN.save(); location.hash = "#/quiz"; } });
  }
  if (!g) out.push({ icon: "🧩", title: "Ghép câu tiếng Anh", sub: "Luyện sắp xếp từ thành câu", href: "#/sentence" });
  return out.slice(0, 4);
};

EN.suggestionCard = () => {
  const list = EN.suggestions();
  if (!list.length) return null;
  return h("section", { class: "card suggest" }, h("h3", {}, "🧭 Hôm nay em nên làm gì?"),
    h("div", { class: "suggest-list" }, list.map((s) => {
      const body = [h("span", { class: "sicon", "aria-hidden": "true" }, s.icon), h("div", { class: "sbody" }, h("b", {}, s.title), h("small", {}, s.sub))];
      return s.go ? h("a", { class: "suggest-item", href: "#", onclick: (e) => { e.preventDefault(); s.go(); } }, body)
        : h("a", { class: "suggest-item", href: s.href }, body);
    })));
};

/* ----- Luyện thông minh ----- */
EN.routes.smart = (root) => {
  const g = EN.gradeNo();
  root.append(h("a", { class: "back", href: "#/challenge" }, "← Thử thách"));
  if (!g) return root.append(h("section", { class: "card center" }, h("div", { class: "emoji" }, "🙂"), h("h2", {}, "Luyện thông minh dành cho Bé lớp 1–5"), h("p", {}, "Hãy chọn một lớp ở trang chủ nhé.")));
  const box = h("div");
  root.append(h("h2", {}, "🧠 Luyện thông minh"), box);

  function intro() {
    const p = plan(g);
    box.textContent = "";
    box.append(h("section", { class: "card" },
      h("p", {}, "Máy chọn 10 câu từ nhiều môn, nhiều hơn ở những chủ đề em còn làm sai, và cả những câu em từng sai."),
      p.focus.length
        ? h("div", {}, h("b", {}, "Hôm nay tập trung:"), h("ul", {}, p.focus.map((s) => h("li", {}, `${EN.SUBJ[s.subj].icon} ${s.t.name} (đúng ${pct(s.acc)}%)`))))
        : h("p", { class: "muted" }, p.unseen ? "Em chưa có chủ đề nào làm sai nhiều. Máy sẽ cho em thử nhiều chủ đề mới." : "Em làm rất tốt! Máy sẽ ôn đều các chủ đề."),
      p.mist ? h("p", {}, `📒 Có ${p.mist} câu em từng sai sẽ được hỏi lại.`) : null,
      h("div", { class: "row center" }, h("button", { class: "btn", type: "button", onclick: start }, "▶ Bắt đầu"))));
  }
  function start() {
    const p = plan(g);
    if (!p.qs.length) { EN.toast("Chưa có câu hỏi để luyện."); return; }
    root.textContent = "";
    EN.runQuestions(root, { listHref: "#/smart", listText: "← Luyện thông minh", title: "🧠 Luyện thông minh", qs: p.qs, progKey: `smart:${g}`, again: () => { root.textContent = ""; EN.routes.smart(root); } });
  }
  intro();
};
})();
