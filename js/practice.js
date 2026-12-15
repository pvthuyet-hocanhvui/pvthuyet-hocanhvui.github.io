/* Các màn hình luyện tập: thẻ từ, trắc nghiệm, nghe, nói, hội thoại, danh sách từ */
(function () {
const { h, say, shuffle } = EN;

EN.pool = () => EN.words(EN.S.level, EN.S.topic);
const kidsMode = () => EN.levelById(EN.S.level).kids;
const back = () => h("a", { class: "back", href: "#/english" }, "← Tiếng Anh");
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const wordRe = (w) => new RegExp("\\b" + esc(w) + "\\b", "i");
const emptyState = (root, title, text, extra) =>
  root.append(h("section", { class: "card center" }, h("div", { class: "emoji" }, "🎉"), h("h2", {}, title), h("p", {}, text), extra, h("p", {}, back())));

/* ================= Thẻ từ vựng ================= */
EN.routes.flash = (root) => {
  root.append(back());
  const pool = EN.pool();
  const box = h("div");
  root.append(h("h2", {}, "🃏 Thẻ từ vựng"), box);
  let words = EN.session(pool, 10), i = 0, known = 0;

  const startSession = (list) => { words = list; i = 0; known = 0; show(); };

  function show() {
    box.textContent = "";
    if (!words.length) {
      return emptyState(box, "Đã ôn xong hôm nay!", "Không còn thẻ nào đến hạn ôn. Quay lại vào ngày mai nhé.",
        h("button", { class: "btn", onclick: () => startSession(shuffle(pool).slice(0, 10)) }, "Ôn thêm 10 từ ngẫu nhiên"));
    }
    if (i >= words.length) {
      return box.append(h("section", { class: "card center" },
        h("div", { class: "emoji" }, "🌟"), h("h2", {}, "Hoàn thành!"),
        h("p", {}, `Bạn nhớ ${known}/${words.length} thẻ.`),
        h("div", { class: "row center" },
          h("button", { class: "btn", onclick: () => startSession(EN.session(pool, 10).length ? EN.session(pool, 10) : shuffle(pool).slice(0, 10)) }, "Học tiếp"),
          h("a", { class: "btn ghost", href: "#/home" }, "Về trang chủ"))));
    }
    const w = words[i];
    let flipped = false;
    const front = () => h("div", { class: "face" },
      w.emoji && h("div", { class: "emoji big" }, w.emoji), h("div", { class: "word" }, w.en), h("div", { class: "hint" }, "Chạm để lật thẻ"));
    const backFace = () => h("div", { class: "face" },
      w.emoji && h("div", { class: "emoji" }, w.emoji), h("div", { class: "word" }, w.vi),
      h("div", { class: "ex" }, w.ex), EN.S.set.vi && h("div", { class: "hint" }, w.exVi));
    const card = h("button", { class: "flash", type: "button", "aria-label": "Lật thẻ", onclick: flip }, front());
    const actions = h("div", { class: "row center", hidden: true },
      h("button", { class: "btn bad", onclick: () => rate(false) }, "😕 Chưa nhớ"),
      h("button", { class: "btn good", onclick: () => rate(true) }, "😀 Nhớ rồi"));
    function flip() {
      flipped = !flipped;
      card.textContent = "";
      card.append(flipped ? backFace() : front());
      actions.hidden = !flipped;
    }
    function rate(ok) {
      EN.grade(w.id, ok);
      EN.reward(ok);
      if (ok) known++;
      i++; show();
    }
    const speak = (slow) => h("button", { class: "btn ghost", type: "button", "aria-label": slow ? "Nghe chậm" : "Nghe",
      onclick: () => say(flipped ? w.ex : w.en, { slow }) }, slow ? "🐢 Chậm" : "🔊 Nghe");
    box.append(EN.progressBar(i, words.length), h("p", { class: "muted" }, `Thẻ ${i + 1}/${words.length}`), card,
      h("div", { class: "row center" }, speak(false), speak(true)), actions);
    say(w.en);
  }
  show();
};

/* ================= Trắc nghiệm & luyện nghe ================= */
function makeQuestion(w, all, kind) {
  const kids = w.kids;
  const types = kind === "listen" ? ["listen"] : ["en2vi", "vi2en", "listen"];
  if (kind !== "listen") {
    if (wordRe(w.en).test(w.ex)) types.push("blank");
    if (!kids) types.push("spell", "spell");
  }
  const type = types[Math.floor(Math.random() * types.length)];
  const others = shuffle(all.filter((x) => x.en !== w.en));
  const dis = [...others.filter((x) => x.topic === w.topic), ...others.filter((x) => x.topic !== w.topic)].slice(0, 3);
  const options = shuffle([w, ...dis]);
  const q = { w, type, options };
  if (type === "en2vi") { q.title = "Nghĩa của từ này là gì?"; q.main = w.en; q.emoji = w.emoji; q.label = (o) => o.vi; q.say = w.en; }
  else if (type === "vi2en") { q.title = "Chọn từ tiếng Anh đúng"; q.main = w.vi; q.emoji = w.emoji; q.label = (o) => o.en; }
  else if (type === "listen") { q.title = "Nghe và chọn đáp án đúng"; q.say = w.en; q.autoSay = true; q.label = (o) => (kids && o.emoji ? o.emoji + " " : "") + o.en; }
  else if (type === "blank") { q.title = "Điền từ còn thiếu"; q.main = w.ex.replace(wordRe(w.en), "_____"); q.sub = w.exVi; q.label = (o) => o.en; }
  else { q.title = "Gõ từ tiếng Anh có nghĩa:"; q.main = w.vi; q.hint = `${w.en[0]}${" _".repeat(Math.max(0, w.en.length - 1))}`; q.say = w.en; }
  return q;
}

function runQuiz(root, kind) {
  root.append(back());
  const all = EN.words(EN.S.level);
  let pool = EN.pool();
  if (pool.length < 4) pool = all;
  const total = Math.min(10, pool.length);
  const picked = [...shuffle(pool.filter((w) => EN.S.srs[w.id] && EN.S.srs[w.id].due <= EN.dayNum())), ...shuffle(pool)]
    .filter((w, idx, a) => a.findIndex((x) => x.id === w.id) === idx).slice(0, total);
  const qs = picked.map((w) => makeQuestion(w, all, kind));
  const box = h("div");
  root.append(h("h2", {}, kind === "listen" ? "🎧 Luyện nghe" : "📝 Trắc nghiệm"), box);
  let i = 0, right = 0;
  const wrong = [];

  function result() {
    box.textContent = "";
    const pct = Math.round((right / qs.length) * 100);
    box.append(h("section", { class: "card center" },
      h("div", { class: "emoji big" }, pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "💪"),
      h("h2", {}, `${right}/${qs.length} câu đúng`),
      h("p", {}, pct >= 80 ? "Xuất sắc!" : pct >= 50 ? "Khá tốt, cố gắng thêm nhé!" : "Đừng nản, luyện thêm là giỏi ngay!"),
      wrong.length > 0 && h("div", { class: "list" }, h("h3", {}, "Từ cần ôn lại"),
        wrong.map((w) => h("div", { class: "row between item" }, h("span", {}, `${w.emoji} ${w.en} – ${w.vi}`), EN.speakBtn(w.en)))),
      h("div", { class: "row center" },
        h("button", { class: "btn", onclick: () => { root.textContent = ""; runQuiz(root, kind); } }, "Làm lại"),
        h("a", { class: "btn ghost", href: "#/home" }, "Về trang chủ"))));
  }

  function show() {
    box.textContent = "";
    if (i >= qs.length) return result();
    const q = qs[i], w = q.w;
    let locked = false;
    const fb = h("div", { class: "fb", "aria-live": "polite" });
    const next = h("button", { class: "btn", hidden: true, onclick: () => { i++; show(); } }, i + 1 === qs.length ? "Xem kết quả" : "Câu tiếp ➜");
    const finish = (ok) => {
      if (locked) return;
      locked = true;
      EN.grade(w.id, ok);
      EN.reward(ok);
      if (ok) right++; else wrong.push(w);
      fb.className = "fb " + (ok ? "good" : "bad");
      fb.append(h("b", {}, ok ? "✅ Chính xác!" : `❌ Đáp án đúng: ${w.en}`), h("div", {}, `${w.en} = ${w.vi}`), h("div", { class: "muted" }, w.ex));
      next.hidden = false; next.focus();
      say(w.en);
    };
    const prompt = h("section", { class: "card center" },
      h("div", { class: "muted" }, q.title),
      q.emoji && h("div", { class: "emoji big" }, q.emoji),
      q.main && h("div", { class: q.type === "blank" ? "ex big" : "word" }, q.main),
      q.sub && EN.S.set.vi && h("div", { class: "hint" }, q.sub),
      q.say && h("div", { class: "row center" }, EN.speakBtn(q.say, "🔊 Nghe"), EN.speakBtn(q.say, "🐢 Chậm", true)),
      q.hint && h("div", { class: "hint spaced" }, q.hint));
    box.append(EN.progressBar(i, qs.length), h("p", { class: "muted" }, `Câu ${i + 1}/${qs.length}`), prompt);

    if (q.type === "spell") {
      const input = h("input", { class: "input", type: "text", autocomplete: "off", autocapitalize: "none", spellcheck: "false", "aria-label": "Đáp án" });
      const form = h("form", { class: "row center", onsubmit: (e) => {
        e.preventDefault();
        if (locked) return;
        const norm = (s) => s.toLowerCase().trim().replace(/\s+/g, " ");
        finish(norm(input.value) === norm(w.en));
        input.disabled = true;
      } }, input, h("button", { class: "btn", type: "submit" }, "Kiểm tra"));
      box.append(form, fb, next);
      input.focus();
    } else {
      const opts = h("div", { class: "options" }, q.options.map((o) => {
        const b = h("button", { class: "btn opt", type: "button", onclick: () => {
          if (locked) return;
          const ok = o.id === w.id;
          b.classList.add(ok ? "good" : "bad");
          if (!ok) [...opts.children].forEach((c, k) => { if (q.options[k].id === w.id) c.classList.add("good"); });
          finish(ok);
        } }, q.label(o));
        return b;
      }));
      box.append(opts, fb, next);
    }
    if (q.autoSay) say(q.say);
  }
  show();
}
EN.routes.quiz = (root) => runQuiz(root, "mix");
EN.routes.listen = (root) => runQuiz(root, "listen");

/* ================= Luyện nói ================= */
EN.routes.speak = (root) => {
  root.append(back());
  const pool = shuffle(EN.pool()).slice(0, 10);
  const items = pool.map((w, k) => (k % 2 ? { text: w.ex, vi: w.exVi, emoji: "", id: null } : { text: w.en, vi: w.vi, emoji: w.emoji, id: w.id }));
  const box = h("div");
  root.append(h("h2", {}, "🎤 Luyện nói"), box);
  if (!EN.canListen) root.insertBefore(h("div", { class: "notice" }, "Trình duyệt này chưa hỗ trợ nhận diện giọng nói (nên dùng Chrome hoặc Edge). Bạn vẫn có thể nghe mẫu, đọc to rồi tự đánh giá."), box);
  let i = 0, good = 0;

  function show() {
    box.textContent = "";
    if (i >= items.length) {
      return box.append(h("section", { class: "card center" }, h("div", { class: "emoji big" }, "🎙️"),
        h("h2", {}, "Hoàn thành!"), h("p", {}, `Bạn đọc tốt ${good}/${items.length} mục.`),
        h("div", { class: "row center" },
          h("button", { class: "btn", onclick: () => { root.textContent = ""; EN.routes.speak(root); } }, "Luyện lại"),
          h("a", { class: "btn ghost", href: "#/home" }, "Về trang chủ"))));
    }
    const it = items[i];
    let rewarded = false;
    const out = h("div", { class: "fb", "aria-live": "polite" });
    const next = h("button", { class: "btn ghost", onclick: () => { i++; show(); } }, "Bỏ qua / Tiếp ➜");
    const done = (ok) => {
      if (rewarded) return;
      rewarded = true;
      if (ok) { good++; if (it.id) EN.grade(it.id, true); }
      EN.reward(ok);
    };
    const mic = EN.canListen && h("button", { class: "btn mic", type: "button", onclick: async () => {
      mic.disabled = true; out.className = "fb"; out.textContent = "🎧 Đang nghe… hãy nói thật rõ nhé";
      try {
        const heard = await EN.listen();
        const sc = EN.score(it.text, heard);
        out.className = "fb " + (sc >= 70 ? "good" : "bad");
        out.textContent = "";
        out.append(h("b", {}, sc >= 85 ? `🌟 Tuyệt vời! ${sc}%` : sc >= 70 ? `👍 Tốt lắm! ${sc}%` : `🔁 Thử lại nhé (${sc}%)`),
          h("div", { class: "muted" }, `Máy nghe được: “${heard[0]}”`), EN.progressBar(sc, 100));
        if (sc >= 70) done(true);
      } catch (err) {
        out.className = "fb bad";
        out.textContent = err === "not-allowed" || err === "service-not-allowed" ? "Hãy cho phép trình duyệt dùng micro rồi thử lại." :
          err === "no-speech" ? "Chưa nghe thấy giọng nói, bạn thử lại nhé." : "Không nhận diện được, thử lại sau nhé.";
      }
      mic.disabled = false;
    } }, "🎤 Bấm để nói");
    const manual = !EN.canListen && h("button", { class: "btn good", onclick: () => { done(true); out.className = "fb good"; out.textContent = "✅ Đã ghi nhận!"; } }, "✅ Mình đã đọc xong");
    box.append(EN.progressBar(i, items.length), h("p", { class: "muted" }, `${i + 1}/${items.length}`),
      h("section", { class: "card center" }, it.emoji && h("div", { class: "emoji big" }, it.emoji),
        h("div", { class: it.text.length > 14 ? "ex big" : "word" }, it.text), EN.S.set.vi && h("div", { class: "hint" }, it.vi)),
      h("div", { class: "row center" }, EN.speakBtn(it.text, "🔊 Nghe mẫu"), EN.speakBtn(it.text, "🐢 Chậm", true), mic, manual), out,
      h("div", { class: "row center" }, next));
    say(it.text);
  }
  show();
};

/* ================= Hội thoại ================= */
EN.routes.dialogues = (root) => {
  root.append(back(), h("h2", {}, "💬 Hội thoại mẫu"), h("p", { class: "muted" }, "Chọn một vai và luyện nói như đang trò chuyện thật."));
  const lv = EN.levelById(EN.S.level);
  root.append(h("div", { class: "grid" }, lv.dialogues.map((d, k) =>
    h("a", { class: "tile", href: `#/dialogue/${lv.id}~${k}` }, h("div", { class: "emoji" }, d.icon), h("b", {}, d.title), h("small", {}, `${d.lines.length} câu`)))));
};

EN.routes.dialogue = (root, arg = "") => {
  const [lid, idx] = arg.split("~");
  const d = EN.levelById(lid).dialogues[+idx];
  root.append(h("a", { class: "back", href: "#/dialogues" }, "← Danh sách hội thoại"));
  if (!d) return root.append(h("p", {}, "Không tìm thấy hội thoại."));
  const alive = EN.alive();
  const box = h("div");
  root.append(h("h2", {}, `${d.icon} ${d.title}`), box);

  function chooseRole() {
    box.textContent = "";
    box.append(h("section", { class: "card center" }, h("h3", {}, "Bạn muốn vào vai nào?"),
      h("div", { class: "row center" },
        h("button", { class: "btn", onclick: () => play("A") }, "Vai A (nói trước)"),
        h("button", { class: "btn", onclick: () => play("B") }, "Vai B (đáp lại)"))));
  }

  function play(role) {
    box.textContent = "";
    const chat = h("div", { class: "chat", "aria-live": "polite" });
    const ctrl = h("div", { class: "ctrl" });
    box.append(chat, ctrl);
    let i = 0;

    const bubble = (line, mine) => {
      const b = h("div", { class: "bubble" + (mine ? " me" : "") }, h("div", {}, line[1]), EN.S.set.vi && h("small", {}, line[2]));
      chat.append(b); b.scrollIntoView({ block: "nearest" });
    };
    const advance = () => { i++; setTimeout(() => alive() && step(), 350); };

    function step() {
      ctrl.textContent = "";
      const line = d.lines[i];
      if (!line) {
        chat.append(h("div", { class: "bubble sys" }, "🎉 Hoàn thành hội thoại!"));
        return ctrl.append(h("div", { class: "row center" },
          h("button", { class: "btn", onclick: () => play(role) }, "Chơi lại"),
          h("button", { class: "btn ghost", onclick: chooseRole }, "Đổi vai"),
          h("a", { class: "btn ghost", href: "#/dialogues" }, "Hội thoại khác")));
      }
      const mine = line[0] === role;
      bubble(line, mine);
      if (!mine) {
        ctrl.append(h("p", { class: "muted" }, "🔊 Bạn máy đang nói…"));
        return say(line[1]).then(() => alive() && advance());
      }
      const out = h("div", { class: "fb", "aria-live": "polite" });
      const mic = EN.canListen && h("button", { class: "btn mic", type: "button", onclick: async () => {
        mic.disabled = true; out.className = "fb"; out.textContent = "🎧 Đang nghe…";
        try {
          const sc = EN.score(line[1], await EN.listen());
          if (sc >= 60) { out.className = "fb good"; out.textContent = `👍 Tốt lắm! ${sc}%`; EN.reward(true); ctrl.querySelectorAll("button").forEach((b) => (b.disabled = true)); setTimeout(() => alive() && advance(), 700); return; }
          out.className = "fb bad"; out.textContent = `🔁 Thử lại nhé (${sc}%)`;
        } catch (err) {
          out.className = "fb bad";
          out.textContent = err === "not-allowed" ? "Hãy cho phép dùng micro." : "Chưa nghe rõ, bạn thử lại nhé.";
        }
        mic.disabled = false;
      } }, "🎤 Nói");
      ctrl.append(h("p", { class: "muted" }, "👉 Đến lượt bạn!"),
        h("div", { class: "row center" }, EN.speakBtn(line[1], "🔊 Nghe mẫu"), EN.speakBtn(line[1], "🐢 Chậm", true), mic,
          h("button", { class: "btn good", onclick: () => { EN.reward(true); advance(); } }, "✅ Đã đọc xong")), out);
    }
    step();
  }
  chooseRole();
};

/* ================= Danh sách từ ================= */
EN.routes.words = (root) => {
  root.append(back(), h("h2", {}, "📖 Danh sách từ"));
  const all = EN.pool();
  const list = h("div", { class: "list" });
  const input = h("input", { class: "input", type: "search", placeholder: "Tìm từ…", "aria-label": "Tìm từ", oninput: render });
  root.append(input, list);
  function render() {
    const q = input.value.trim().toLowerCase();
    list.textContent = "";
    const rows = all.filter((w) => !q || w.en.toLowerCase().includes(q) || w.vi.toLowerCase().includes(q));
    if (!rows.length) list.append(h("p", { class: "muted" }, "Không có từ nào phù hợp."));
    for (const w of rows) {
      const c = EN.S.srs[w.id];
      list.append(h("div", { class: "row between item" },
        h("div", {}, h("b", {}, `${w.emoji} ${w.en}`.trim()), h("div", { class: "muted" }, w.vi), h("small", { class: "muted" }, w.ex)),
        h("div", { class: "row" }, h("span", { class: "chip", title: "Mức nhớ" }, c ? `Lv ${c.box}` : "Mới"), EN.speakBtn(w.en))));
    }
  }
  render();
};
})();
