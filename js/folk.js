/* Đố vui dân gian: giải câu đố dân gian Việt Nam, có gợi ý. Dữ liệu ở js/folk-data.js (window.FOLK). */
(function () {
const { h, shuffle } = EN;
const back = () => h("a", { class: "back", href: "#/games" }, "← Trò chơi");

const defaultLevel = () => { const g = EN.gradeNo(); return g <= 2 && g > 0 ? 1 : g === 5 ? 3 : 2; };
const LEVELS = [[1, "🌱 Dễ"], [2, "🌿 Vừa"], [3, "🌳 Khó hơn"]];

EN.routes.riddle = (root) => {
  const F = window.FOLK, S = EN.S;
  const box = h("div");
  root.append(back(), h("h2", {}, "🤔 Đố vui dân gian"), box);
  if (!F || !F.cats || !F.cats.length) { box.append(h("section", { class: "card center" }, h("p", {}, "Câu đố đang được chuẩn bị."))); return; }

  let cat = "all", level = +(S.times.riddleLevel || defaultLevel());
  const pool = () => F.cats.filter((c) => cat === "all" || c.id === cat)
    .flatMap((c) => c.items.filter((it) => it.level <= level).map((it) => ({ ...it, cat: c })));

  function setup() {
    box.textContent = "";
    const n = pool().length;
    box.append(h("p", { class: "muted" }, "Đọc câu đố và đoán xem đó là gì. Bí quá thì bấm 💡 Gợi ý nhé!"),
      h("h3", {}, "Chủ đề"),
      h("div", { class: "chips" }, [{ id: "all", name: "Tất cả", icon: "🌈" }, ...F.cats].map((c) =>
        h("button", { class: "pill", type: "button", "aria-pressed": String(c.id === cat), onclick: () => { cat = c.id; setup(); } }, `${c.icon} ${c.name}`))),
      h("h3", {}, "Độ khó (tính đến mức này)"),
      h("div", { class: "chips" }, LEVELS.map(([v, t]) =>
        h("button", { class: "pill", type: "button", "aria-pressed": String(v === level), onclick: () => { level = v; S.times.riddleLevel = v; EN.save(); setup(); } }, t))),
      h("p", { class: "muted" }, `Có ${n} câu đố phù hợp.`),
      S.prog["games:riddle"] ? h("p", { class: "muted" }, `Điểm cao nhất: ${S.prog["games:riddle"].best}%`) : null,
      h("div", { class: "row center" }, h("button", { class: "btn", type: "button", disabled: n < 4, onclick: play }, "▶ Bắt đầu")));
  }

  function play() {
    const all = pool(), qs = shuffle(all).slice(0, 10);
    let i = 0, right = 0, hints = 0;
    const wrong = [];

    function result() {
      box.textContent = "";
      const pct = Math.round((right / qs.length) * 100), st = EN.starsFor(pct);
      EN.recordProg("games:riddle", pct);
      box.append(h("section", { class: "card center" },
        h("div", { class: "emoji big" }, st === 3 ? "🏆" : st >= 1 ? "👍" : "💪"),
        h("h2", {}, `${right}/${qs.length} câu đố`), h("div", { class: "stars big on" }, EN.starsText(st)),
        hints ? h("p", { class: "muted" }, `Em đã dùng ${hints} lần gợi ý.`) : null,
        wrong.length ? h("div", { class: "list" }, h("h3", {}, "Những câu cần xem lại"),
          wrong.map((q) => h("div", { class: "item" }, h("div", {}, q.q), h("b", {}, `Đáp án: ${q.a}`)))) : null,
        h("div", { class: "row center" }, h("button", { class: "btn", type: "button", onclick: play }, "Chơi lại"),
          h("button", { class: "btn ghost", type: "button", onclick: setup }, "Đổi chủ đề"))));
    }

    function show() {
      box.textContent = "";
      if (i >= qs.length) return result();
      const q = qs[i];
      let locked = false;
      const others = shuffle([...new Set(all.filter((x) => x.a !== q.a && x.cat.id === q.cat.id).map((x) => x.a))]);
      const extra = shuffle([...new Set(F.cats.flatMap((c) => c.items.map((x) => x.a)).filter((a) => a !== q.a && !others.includes(a)))]);
      const choices = shuffle([q.a, ...others, ...extra].filter((v, k, a) => a.indexOf(v) === k).slice(0, 4));
      const fb = h("div", { class: "fb", "aria-live": "polite" });
      const hint = h("div", { class: "hint-text", hidden: true, role: "note" }, "💡 ", q.hint);
      const next = h("button", { class: "btn", type: "button", hidden: true, onclick: () => { i++; show(); } }, i + 1 === qs.length ? "Xem kết quả" : "Câu đố tiếp ➜");
      const hintBtn = h("button", { class: "btn ghost small", type: "button", onclick: () => { if (hint.hidden) hints++; hint.hidden = false; hintBtn.disabled = true; } }, "💡 Gợi ý");
      const finish = (ok) => {
        if (locked) return;
        locked = true; hintBtn.disabled = true;
        EN.reward(ok, "games:riddle");
        if (ok) right++; else wrong.push(q);
        fb.className = "fb " + (ok ? "good" : "bad");
        fb.append(...[h("b", {}, ok ? "✅ Chính xác!" : `❌ Đáp án đúng: ${q.a}`),
          h("div", { class: "explain" }, `${q.emoji || ""} ${q.explain || ""}`.trim()),
          h("small", { class: "muted" }, q.src === "dân gian" ? "Câu đố dân gian" : "Câu đố theo lối dân gian")].filter(Boolean));
        next.hidden = false; next.focus();
      };
      box.append(EN.progressBar(i, qs.length), h("p", { class: "muted" }, `Câu ${i + 1}/${qs.length} · ${q.cat.icon} ${q.cat.name}`),
        h("section", { class: "card qcard riddle-card" }, h("div", { class: "emoji big", "aria-hidden": "true" }, "🤔"),
          h("div", { class: "qtext riddle-text" }, q.q), h("div", { class: "row center" }, EN.speakBtn(q.q, "🔊 Nghe đố", false, "vi"), hintBtn)),
        hint);
      const opts = h("div", { class: "options" }, choices.map((c) => {
        const b = h("button", { class: "btn opt", type: "button", onclick: () => {
          if (locked) return;
          const ok = c === q.a;
          b.classList.add(ok ? "good" : "bad");
          if (!ok) [...opts.children].forEach((el, k) => { if (choices[k] === q.a) el.classList.add("good"); });
          finish(ok);
        } }, c);
        return b;
      }));
      box.append(opts, fb, next);
    }
    show();
  }
  setup();
};
})();
