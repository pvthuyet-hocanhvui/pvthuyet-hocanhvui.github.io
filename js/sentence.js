/* Ghép câu tiếng Anh: sắp xếp từ thành câu (theo nghĩa / theo tiếng nghe) và chọn nghĩa của câu.
 * Nguồn câu: câu ví dụ của từ vựng và các câu trong hội thoại của cấp độ đang học. */
(function () {
const { h, shuffle } = EN;
const back = () => h("a", { class: "back", href: "#/english" }, "← Tiếng Anh");
const norm = (s) => s.toLowerCase().replace(/[.,!?;:"“”]/g, "").replace(/\s+/g, " ").trim();

function sentencePool(level, topic, maxTok) {
  const lv = EN.levelById(level), out = [], seen = new Set();
  const push = (en, vi) => {
    const tokens = String(en).trim().split(/\s+/);
    const key = norm(en);
    if (tokens.length < 3 || tokens.length > maxTok || seen.has(key)) return;
    seen.add(key);
    out.push({ en: tokens.join(" "), vi, tokens });
  };
  for (const w of EN.words(level, topic)) push(w.ex, w.exVi);
  if (topic === "all") for (const d of lv.dialogues) for (const l of d.lines) push(l[1], l[2]);
  return out;
}

function makeQuestions(pool, n, g) {
  const kinds = g === 1 || g === 2 ? ["build", "build", "translate"] : ["build", "listen", "translate"];
  return shuffle(pool).slice(0, n).map((s) => {
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    if (kind !== "translate") return { ...s, kind };
    const others = shuffle(pool.filter((x) => x.vi !== s.vi)).slice(0, 3).map((x) => x.vi);
    if (others.length < 3) return { ...s, kind: "build" };
    return { ...s, kind, choices: shuffle([s.vi, ...others]) };
  });
}

EN.routes.sentence = (root) => {
  const S = EN.S, level = S.level, g = EN.gradeNo();
  const maxTok = g === 1 ? 6 : g === 2 ? 8 : 12;
  const tag = `en:${level}:sentence`;
  const box = h("div");
  root.append(back(), h("h2", {}, "🧩 Ghép câu"), box);

  let pool = sentencePool(level, S.topic, maxTok);
  if (pool.length < 6) pool = sentencePool(level, "all", maxTok); // chủ đề quá ít câu thì lấy cả cấp độ
  if (pool.length < 4) { box.append(h("section", { class: "card center" }, h("p", {}, "Chưa đủ câu để luyện ở cấp độ này."))); return; }

  const qs = makeQuestions(pool, Math.min(10, pool.length), g);
  let i = 0, right = 0;
  const wrong = [];

  function result() {
    box.textContent = "";
    const pct = Math.round((right / qs.length) * 100), st = EN.starsFor(pct);
    EN.recordProg(tag, pct);
    box.append(h("section", { class: "card center" },
      h("div", { class: "emoji big" }, st === 3 ? "🏆" : st >= 1 ? "👍" : "💪"),
      h("h2", {}, `${right}/${qs.length} câu đúng`),
      h("div", { class: "stars big on" }, EN.starsText ? EN.starsText(st) : "⭐".repeat(st)),
      wrong.length > 0 && h("div", { class: "list" }, h("h3", {}, "Những câu cần xem lại"),
        wrong.map((q) => h("div", { class: "item" }, h("b", {}, q.en), h("div", { class: "muted" }, q.vi), EN.speakBtn(q.en)))),
      h("div", { class: "row center" },
        h("button", { class: "btn", type: "button", onclick: () => { root.textContent = ""; EN.routes.sentence(root); } }, "Chơi lại"),
        h("a", { class: "btn ghost", href: "#/english" }, "Tiếng Anh"))));
  }

  function show() {
    box.textContent = "";
    if (i >= qs.length) return result();
    const q = qs[i];
    let locked = false;
    const fb = h("div", { class: "fb", "aria-live": "polite" });
    const next = h("button", { class: "btn", type: "button", hidden: true, onclick: () => { i++; show(); } }, i + 1 === qs.length ? "Xem kết quả" : "Câu tiếp ➜");
    const finish = (ok, given) => {
      if (locked) return;
      locked = true;
      EN.reward(ok, tag);
      if (ok) right++; else wrong.push(q);
      fb.className = "fb " + (ok ? "good" : "bad");
      fb.append(...[h("b", {}, ok ? "✅ Chính xác!" : "❌ Chưa đúng"),
        !ok && given && h("div", { class: "muted" }, `Em chọn: ${given}`),
        h("div", { class: "explain" }, h("b", {}, q.en)), h("div", { class: "muted" }, q.vi)].filter(Boolean));
      next.hidden = false; next.focus();
      EN.say(q.en);
    };

    const title = q.kind === "build" ? "Sắp xếp các từ thành câu đúng" : q.kind === "listen" ? "Nghe rồi sắp xếp các từ" : "Câu này có nghĩa là gì?";
    box.append(EN.progressBar(i, qs.length), h("p", { class: "muted" }, `Câu ${i + 1}/${qs.length}`));

    if (q.kind === "translate") {
      box.append(h("section", { class: "card qcard" }, h("div", { class: "muted" }, title),
        h("div", { class: "qtext sentence-en" }, q.en),
        h("div", { class: "row center" }, EN.speakBtn(q.en, "🔊 Nghe"), EN.speakBtn(q.en, "🐢 Chậm", true))));
      const opts = h("div", { class: "options" }, q.choices.map((c) => {
        const b = h("button", { class: "btn opt", type: "button", onclick: () => {
          if (locked) return;
          const ok = c === q.vi;
          b.classList.add(ok ? "good" : "bad");
          if (!ok) [...opts.children].forEach((el, k) => { if (q.choices[k] === q.vi) el.classList.add("good"); });
          finish(ok, ok ? "" : c);
        } }, c);
        return b;
      }));
      box.append(opts, fb, next);
      EN.say(q.en);
      return;
    }

    // Dạng sắp xếp từ
    const items = shuffle(q.tokens.map((text, id) => ({ id, text })));
    let placed = [];
    const hintVi = h("div", { class: "hint", hidden: q.kind === "listen" }, q.vi);
    const answer = h("div", { class: "sent-answer", "aria-live": "polite" });
    const bank = h("div", { class: "sent-bank" });
    const checkBtn = h("button", { class: "btn", type: "button", disabled: true, onclick: () => {
      if (locked || placed.length !== items.length) return;
      const ok = norm(placed.map((t) => t.text).join(" ")) === norm(q.en);
      answer.classList.add(ok ? "ok" : "no");
      finish(ok, ok ? "" : placed.map((t) => t.text).join(" "));
      [...answer.children, ...bank.children].forEach((c) => (c.disabled = true));
      checkBtn.disabled = true; resetBtn.disabled = true;
    } }, "Kiểm tra");
    const resetBtn = h("button", { class: "btn ghost", type: "button", onclick: () => { if (!locked) { placed = []; draw(); } } }, "↺ Làm lại");

    const chip = (t, fn) => h("button", { class: "word-chip", type: "button", onclick: fn }, t.text);
    function draw() {
      answer.textContent = ""; bank.textContent = "";
      placed.forEach((t) => answer.append(chip(t, () => { if (locked) return; placed = placed.filter((x) => x.id !== t.id); draw(); })));
      if (!placed.length) answer.append(h("span", { class: "placeholder" }, "Chạm vào các từ bên dưới theo thứ tự"));
      items.filter((t) => !placed.some((p) => p.id === t.id)).forEach((t) => bank.append(chip(t, () => { if (locked) return; placed.push(t); draw(); })));
      checkBtn.disabled = locked || placed.length !== items.length;
    }

    box.append(h("section", { class: "card qcard" }, h("div", { class: "muted" }, title),
      q.kind === "build" ? h("div", { class: "qtext" }, q.vi) : h("div", { class: "emoji" }, "🎧"),
      q.kind === "listen" && h("button", { class: "btn ghost small", type: "button", onclick: () => { hintVi.hidden = !hintVi.hidden; } }, "💡 Xem nghĩa tiếng Việt"),
      hintVi,
      h("div", { class: "row center" }, EN.speakBtn(q.en, "🔊 Nghe"), EN.speakBtn(q.en, "🐢 Chậm", true))),
      answer, bank, h("div", { class: "row center" }, checkBtn, resetBtn), fb, next);
    draw();
    if (q.kind === "listen") EN.say(q.en);
  }
  show();
};
})();
