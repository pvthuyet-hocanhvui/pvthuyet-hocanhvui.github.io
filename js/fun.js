/* Trò chơi vui: lật thẻ ghi nhớ, xếp chữ cái, bóng bay toán học + màn hình "Trò chơi" */
(function () {
const { h, shuffle } = EN;
const back = (href = "#/games", t = "← Trò chơi") => h("a", { class: "back", href }, t);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const chip = (label, on, fn) => h("button", { class: "pill", type: "button", "aria-pressed": String(on), onclick: fn }, label);

/* ================= Màn hình Trò chơi ================= */
EN.GAMES = [
  ["#/balloon", "🎈", "Bóng bay toán học", "Chọn đáp án đúng trước khi bóng bay mất"],
  ["#/robot", "🤖", "Robot lập trình", "Lắp robot, ghép khối lệnh đưa robot về đích"],
  ["#/riddle", "🤔", "Đố vui dân gian", "Giải câu đố dân gian, có gợi ý"],
  ["#/chess", "♞", "Cờ vua", "Đấu với máy, có gợi ý nước đi"],
  ["#/tetris", "🧱", "Xếp hình", "Xếp các khối thành hàng ngang"],
  ["#/memory", "🃏", "Lật thẻ ghi nhớ", "Tìm các cặp hình và từ"],
  ["#/scramble", "🔤", "Xếp chữ cái", "Sắp xếp chữ thành từ tiếng Anh"],
  ["#/times", "✖️", "Bảng cửu chương", "Tính nhanh có bấm giờ"],
  ["#/trace", "✍️", "Tập viết", "Tô chữ cái và chữ số"],
  ["#/dictation", "🎧", "Nghe viết chính tả", "Nghe rồi gõ lại"]
];
EN.routes.games = (root) => {
  const g = EN.gradeNo();
  const list = EN.GAMES.filter((x) => g || x[0] !== "#/trace");
  root.append(h("h2", {}, "🎮 Trò chơi"), h("p", { class: "muted" }, "Vừa chơi vừa học, nhận sao khi chơi tốt nhé!"),
    h("div", { class: "grid more" }, list.map(([href, icon, title, sub]) =>
      h("a", { class: "tile", href }, h("div", { class: "emoji" }, icon), h("b", {}, title), h("small", {}, sub)))));
};

/* ================= Lật thẻ ghi nhớ ================= */
EN.routes.memory = (root) => {
  const S = EN.S, level = S.level, kids = EN.levelById(level).kids, tag = `en:${level}:memory`, alive = EN.alive();
  let pairs = 6;
  const box = h("div");
  root.append(back(), h("h2", {}, "🃏 Lật thẻ ghi nhớ"), box);

  const pool = () => EN.words(level).filter((w) => /^[a-z' -]+$/i.test(w.en) && w.en.length <= 12 && (!kids || w.emoji));

  function setup() {
    box.textContent = "";
    box.append(h("p", { class: "muted" }, kids ? "Ghép mỗi hình với từ tiếng Anh tương ứng." : "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."),
      h("h3", {}, "Số cặp"),
      h("div", { class: "chips" }, [6, 8, 10].map((n) => chip(`${n} cặp`, n === pairs, () => { pairs = n; setup(); }))),
      S.prog[tag] ? h("p", { class: "muted" }, `Điểm cao nhất: ${S.prog[tag].best}`) : null,
      h("div", { class: "row center" }, h("button", { class: "btn", type: "button", onclick: play }, "▶ Bắt đầu")));
  }

  function play() {
    const seen = new Set();
    const words = shuffle(pool()).filter((w) => { const k = kids ? w.emoji : w.vi; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, pairs);
    if (words.length < 4) return EN.toast("Chưa đủ từ để chơi trò này.");
    const cards = shuffle(words.flatMap((w, i) => [
      { id: i, side: "a", text: kids ? w.emoji : w.vi, big: kids, word: w },
      { id: i, side: "b", text: w.en, big: false, word: w }
    ]));
    const cols = cards.length <= 12 ? 3 : 4;
    let first = null, lock = false, moves = 0, found = 0;
    const t0 = Date.now();
    const info = h("div", { class: "row between" }, h("b", {}, "Lượt: 0"), h("b", {}, `Cặp: 0/${words.length}`));
    const grid = h("div", { class: "mem-grid", style: `--cols:${cols}` });
    const els = cards.map((c) => {
      const b = h("button", { class: "mem-card", type: "button", "aria-label": "Thẻ úp" }, h("span", { class: "mem-back" }, "❓"), h("span", { class: "mem-face" + (c.big ? " big" : "") }, c.text));
      b.addEventListener("click", () => flip(c, b));
      grid.append(b);
      return b;
    });
    const upd = () => { info.children[0].textContent = `Lượt: ${moves}`; info.children[1].textContent = `Cặp: ${found}/${words.length}`; };

    function flip(c, b) {
      if (lock || b.classList.contains("up") || b.classList.contains("done")) return;
      b.classList.add("up"); b.setAttribute("aria-label", c.text);
      if (c.side === "b") EN.say(c.word.en);
      if (!first) { first = [c, b]; return; }
      moves++;
      const [c1, b1] = first; first = null;
      if (c1.id === c.id) {
        found++;
        b1.classList.add("done"); b.classList.add("done");
        upd();
        if (found === words.length) setTimeout(() => alive() && finish(), 500);
      } else {
        lock = true; upd();
        setTimeout(() => { b1.classList.remove("up"); b.classList.remove("up"); b1.setAttribute("aria-label", "Thẻ úp"); b.setAttribute("aria-label", "Thẻ úp"); lock = false; }, 900);
      }
    }

    function finish() {
      const secs = Math.round((Date.now() - t0) / 1000);
      const pct = Math.max(10, Math.min(100, Math.round((words.length * 1.4 / moves) * 100)));
      const st = EN.starsFor(pct);
      EN.reward(true, tag); EN.recordProg(tag, pct);
      box.textContent = "";
      box.append(h("section", { class: "card center" },
        h("div", { class: "emoji big" }, st === 3 ? "🏆" : "🎉"), h("h2", {}, "Em đã tìm hết các cặp!"),
        h("div", { class: "stars big on" }, EN.starsText(st)),
        h("p", {}, `${moves} lượt · ${secs} giây`),
        h("div", { class: "row center" }, h("button", { class: "btn", type: "button", onclick: play }, "Chơi lại"), h("button", { class: "btn ghost", type: "button", onclick: setup }, "Đổi số cặp"),
          h("a", { class: "btn ghost", href: "#/games" }, "Trò chơi khác"))));
    }
    box.textContent = "";
    box.append(info, grid);
  }
  setup();
};

/* ================= Xếp chữ cái ================= */
EN.routes.scramble = (root) => {
  const S = EN.S, level = S.level, alive = EN.alive();
  const box = h("div");
  root.append(back(), h("h2", {}, "🔤 Xếp chữ cái"), box);
  const pool = EN.words(level).filter((w) => /^[a-z]{3,8}$/i.test(w.en));

  function start() {
    const words = shuffle(pool).slice(0, 10);
    if (words.length < 3) return box.append(h("p", { class: "notice" }, "Chưa đủ từ để chơi trò này."));
    let i = 0, right = 0;

    function show() {
      box.textContent = "";
      if (i >= words.length) return end();
      const w = words[i], word = w.en.toLowerCase(), tag = `en:${level}:${w.topic}`;
      let letters = shuffle(word.split("").map((ch, k) => ({ ch, k })));
      if (letters.length > 1 && letters.map((x) => x.ch).join("") === word) letters = letters.reverse();
      const slots = Array(word.length).fill(null);
      let hinted = false, locked = false;
      const slotEls = slots.map((_, k) => h("button", { class: "sc-slot", type: "button", "aria-label": `Ô ${k + 1}`, onclick: () => remove(k) }, ""));
      const tileEls = letters.map((t, idx) => h("button", { class: "sc-tile", type: "button", onclick: () => place(idx) }, t.ch));
      const fb = h("div", { class: "fb", "aria-live": "polite" });
      const row = h("div", { class: "sc-slots" }, slotEls);

      function draw() {
        slotEls.forEach((el, k) => { el.textContent = slots[k] != null ? letters[slots[k]].ch : ""; });
        tileEls.forEach((el, idx) => { el.disabled = slots.includes(idx); });
      }
      function place(idx) {
        if (locked) return;
        const k = slots.indexOf(null);
        if (k < 0) return;
        slots[k] = idx; draw();
        if (!slots.includes(null)) check();
      }
      function remove(k) { if (!locked && slots[k] != null) { slots[k] = null; draw(); } }
      function check() {
        const got = slots.map((s) => letters[s].ch).join("");
        if (got === word) {
          locked = true;
          row.classList.add("good");
          if (!hinted) right++;
          EN.reward(!hinted, tag);
          fb.className = "fb good"; fb.textContent = `✅ Đúng rồi! ${w.en} = ${w.vi}`;
          EN.say(w.en);
          next.hidden = false; next.focus();
        } else {
          row.classList.add("shake");
          fb.className = "fb bad"; fb.textContent = "Chưa đúng, thử lại nhé!";
          setTimeout(() => { row.classList.remove("shake"); slots.fill(null); draw(); fb.className = "fb"; fb.textContent = ""; }, 700);
        }
      }
      function hint() {
        if (locked) return;
        hinted = true;
        slots.fill(null);
        // đặt sẵn các chữ đầu theo đúng thứ tự
        const need = word.split("");
        const used = new Set();
        let upto = 0;
        for (let k = 0; k < Math.min(2, need.length - 1); k++) {
          const idx = letters.findIndex((t, j) => t.ch === need[k] && !used.has(j));
          if (idx >= 0) { used.add(idx); slots[k] = idx; upto++; }
        }
        draw();
        fb.className = "fb"; fb.textContent = upto ? "Gợi ý: đã điền sẵn các chữ đầu." : "";
      }
      const next = h("button", { class: "btn", type: "button", hidden: true, onclick: () => { i++; show(); } }, i + 1 === words.length ? "Xem kết quả" : "Từ tiếp ➜");

      box.append(EN.progressBar(i, words.length), h("p", { class: "muted" }, `Từ ${i + 1}/${words.length}`),
        h("section", { class: "card center" }, w.emoji && h("div", { class: "emoji big" }, w.emoji), h("div", { class: "qtext" }, w.vi),
          h("div", { class: "row center" }, EN.speakBtn(w.en, "🔊 Nghe"))),
        row, h("div", { class: "sc-tiles" }, tileEls), fb,
        h("div", { class: "row center" }, h("button", { class: "btn ghost", type: "button", onclick: hint }, "💡 Gợi ý"), next));
      draw();
    }

    function end() {
      const pct = Math.round((right / words.length) * 100), st = EN.starsFor(pct);
      EN.recordProg(`en:${level}:scramble`, pct);
      box.append(h("section", { class: "card center" },
        h("div", { class: "emoji big" }, st === 3 ? "🏆" : st >= 1 ? "👍" : "💪"), h("h2", {}, `${right}/${words.length} từ không cần gợi ý`),
        h("div", { class: "stars big on" }, EN.starsText(st)),
        h("div", { class: "row center" }, h("button", { class: "btn", type: "button", onclick: () => { box.textContent = ""; start(); } }, "Chơi lại"),
          h("a", { class: "btn ghost", href: "#/games" }, "Trò chơi khác"))));
    }
    show();
  }
  start();
};

/* ================= Bóng bay toán học ================= */
function balloonQuestion(g) {
  let a, b, text, ans;
  const pick = rnd(0, 99);
  if (g <= 1) {
    if (pick < 55) { a = rnd(1, 9); b = rnd(1, 10 - 0); text = `${a} + ${b}`; ans = a + b; }
    else { a = rnd(5, 18); b = rnd(1, Math.min(9, a)); text = `${a} − ${b}`; ans = a - b; }
  } else if (g === 2) {
    if (pick < 40) { a = rnd(10, 60); b = rnd(5, 39); text = `${a} + ${b}`; ans = a + b; }
    else if (pick < 75) { a = rnd(30, 99); b = rnd(5, a - 1); text = `${a} − ${b}`; ans = a - b; }
    else { a = rnd(2, 5); b = rnd(2, 9); text = `${a} × ${b}`; ans = a * b; }
  } else if (g === 3) {
    if (pick < 50) { a = rnd(2, 9); b = rnd(2, 9); text = `${a} × ${b}`; ans = a * b; }
    else if (pick < 80) { b = rnd(2, 9); ans = rnd(2, 9); a = b * ans; text = `${a} : ${b}`; }
    else { a = rnd(100, 600); b = rnd(20, 300); text = `${a} + ${b}`; ans = a + b; }
  } else if (g === 4) {
    if (pick < 40) { a = rnd(11, 99); b = rnd(3, 9); text = `${a} × ${b}`; ans = a * b; }
    else if (pick < 70) { b = rnd(3, 9); ans = rnd(12, 99); a = b * ans; text = `${a} : ${b}`; }
    else { a = rnd(500, 900); b = rnd(100, 499); text = `${a} − ${b}`; ans = a - b; }
  } else {
    if (pick < 40) { a = rnd(11, 30); b = rnd(11, 19); text = `${a} × ${b}`; ans = a * b; }
    else if (pick < 70) { b = rnd(11, 25); ans = rnd(11, 40); a = b * ans; text = `${a} : ${b}`; }
    else { a = rnd(2, 9); b = rnd(2, 9); const c = rnd(2, 9); text = `(${a} + ${b}) × ${c}`; ans = (a + b) * c; }
  }
  const set = new Set([ans]);
  let guard = 0;
  while (set.size < 4 && guard++ < 60) {
    const d = rnd(1, Math.max(3, Math.round(ans * 0.25) || 3)) * (Math.random() < 0.5 ? -1 : 1);
    const v = ans + d;
    if (v >= 0) set.add(v);
  }
  while (set.size < 4) set.add(ans + set.size);
  return { text, ans, options: shuffle([...set]) };
}

EN.routes.balloon = (root) => {
  const S = EN.S, g = EN.gradeNo() || 3, tag = `math:${g}:balloon`, alive = EN.alive();
  const box = h("div");
  root.append(back(), h("h2", {}, "🎈 Bóng bay toán học"), box);
  const COLORS = ["bl-r", "bl-b", "bl-g", "bl-y"];

  function intro() {
    box.textContent = "";
    box.append(h("section", { class: "card center" }, h("div", { class: "emoji big" }, "🎈"),
      h("p", {}, "Tính nhẩm và bấm vào quả bóng có đáp án đúng trước khi bóng bay mất. Em có 3 mạng ❤️."),
      S.prog[tag] ? h("p", { class: "muted" }, `Điểm cao nhất: ${S.prog[tag].best}`) : null,
      h("div", { class: "row center" }, h("button", { class: "btn", type: "button", onclick: run }, "▶ Bắt đầu"))));
  }

  function run() {
    let lives = 3, score = 0, timer = 0, over = false;
    const head = h("div", { class: "row between" }, h("b", {}, "Điểm: 0"), h("b", { "aria-live": "polite" }, "❤️❤️❤️"));
    const qEl = h("div", { class: "bl-q", "aria-live": "polite" });
    const field = h("div", { class: "bl-field" });
    box.textContent = "";
    box.append(head, qEl, field);
    const upd = () => { head.children[0].textContent = `Điểm: ${score}`; head.children[1].textContent = "❤️".repeat(Math.max(0, lives)) + "🖤".repeat(3 - Math.max(0, lives)); };

    function round() {
      if (over || !alive()) return;
      clearTimeout(timer);
      const q = balloonQuestion(g), ms = Math.max(4200, 9000 - score * 220);
      qEl.textContent = `${q.text} = ?`;
      field.textContent = "";
      let answered = false;
      q.options.forEach((v, k) => {
        const b = h("button", { class: `balloon ${COLORS[k % 4]}`, type: "button", style: `left:${3 + k * 24}%;animation-duration:${ms}ms;animation-delay:${k * 120}ms`, "aria-label": `Đáp án ${v}` },
          h("span", {}, String(v)));
        b.addEventListener("click", () => {
          if (answered || over) return;
          answered = true; clearTimeout(timer);
          if (v === q.ans) {
            score++; b.classList.add("pop");
            if (score % 5 === 0) EN.reward(true, tag);
            upd(); setTimeout(round, 350);
          } else {
            b.classList.add("wrong"); lose(`Đáp án đúng là ${q.ans}`);
          }
        });
        field.append(b);
      });
      timer = setTimeout(() => { if (!answered && !over && alive()) { answered = true; lose(`Đáp án đúng là ${q.ans}`); } }, ms + 500);
    }
    function lose(msg) {
      lives--; upd();
      qEl.textContent = msg;
      if (lives <= 0) return setTimeout(finish, 900);
      setTimeout(round, 900);
    }
    function finish() {
      if (over || !alive()) return;
      over = true; clearTimeout(timer);
      EN.reward(score >= 3, tag);
      const pct = Math.min(100, score * 8), st = EN.starsFor(pct);
      const prev = S.prog[tag] ? S.prog[tag].best : 0;
      EN.recordProg(tag, pct);
      box.textContent = "";
      box.append(h("section", { class: "card center" },
        h("div", { class: "emoji big" }, st === 3 ? "🏆" : st >= 1 ? "🎉" : "💪"), h("h2", {}, `Em đã nổ ${score} quả bóng!`),
        h("div", { class: "stars big on" }, EN.starsText(st)),
        pct > prev && prev > 0 ? h("p", {}, "🎉 Kỷ lục mới!") : null,
        h("div", { class: "row center" }, h("button", { class: "btn", type: "button", onclick: run }, "Chơi lại"),
          h("a", { class: "btn ghost", href: "#/games" }, "Trò chơi khác"))));
    }
    upd(); round();
  }
  intro();
};
})();
