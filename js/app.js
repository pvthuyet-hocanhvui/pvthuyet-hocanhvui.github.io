/* Trang chủ, tiến độ, cài đặt, điều hướng, PWA */
(function () {
const { h } = EN;

/* ================= Tiếng Anh (chủ đề + các kiểu luyện tập) ================= */
EN.routes.english = (root) => {
  const S = EN.S, lv = EN.levelById(S.level), pool = EN.pool();
  const rerender = () => { root.textContent = ""; EN.routes.english(root); };

  root.append(h("a", { class: "back", href: "#/home" }, "← Trang chủ"),
    h("section", { class: "banner s-en" }, h("div", { class: "bicon" }, "🗣️"),
      h("div", {}, h("h1", {}, `Tiếng Anh – ${lv.name}`), h("p", {}, lv.desc || "Từ vựng, nghe, nói, hội thoại"))));

  root.append(h("h3", {}, "Chủ đề"),
    h("div", { class: "chips" },
      [{ id: "all", name: "Tất cả", icon: "🌈" }, ...lv.topics].map((t) =>
        h("button", { class: "pill", type: "button", "aria-pressed": String(t.id === S.topic),
          onclick: () => { S.topic = t.id; EN.save(); rerender(); } }, `${t.icon} ${t.name}`))));

  const due = EN.dueCount(pool);
  const modes = [
    ["#/flash", "🃏", "Thẻ từ vựng", `${due} thẻ cần học/ôn`],
    ["#/quiz", "📝", "Trắc nghiệm", "10 câu hỗn hợp"],
    ["#/listen", "🎧", "Luyện nghe", "Nghe và chọn đáp án"],
    ["#/speak", "🎤", "Luyện nói", EN.canListen ? "Chấm điểm phát âm" : "Nghe mẫu & tự đọc"],
    ["#/dialogues", "💬", "Hội thoại", `${lv.dialogues.length} bài mẫu`],
    ["#/words", "📖", "Danh sách từ", `${pool.length} từ`]
  ];
  root.append(h("h3", {}, "Luyện tập"),
    h("div", { class: "grid" }, modes.map(([href, icon, title, sub]) =>
      h("a", { class: "tile", href }, h("div", { class: "emoji" }, icon), h("b", {}, title), h("small", {}, sub)))));
};

/* ================= Trang chủ ================= */
EN.routes.home = (root) => {
  const S = EN.S, p = EN.profile(), g = EN.gradeNo(), lv = EN.levelById(S.level);
  const today = EN.todayCount(), goal = S.set.goal;
  const pick = (id) => { S.level = id; S.topic = "all"; EN.save(); document.body.classList.toggle("kids", EN.levelById(id).kids); root.textContent = ""; EN.routes.home(root); };

  root.append(h("section", { class: "hero" },
    h("div", { class: "hello" }, h("div", { class: "avatar " + (S.frame || "") }, p.avatar),
      h("div", {}, h("h1", {}, `Xin chào ${p.name}!`),
        h("p", {}, S.streak > 0 ? `🔥 Em đã học liên tiếp ${S.streak} ngày. Giữ vững nhé!` : "Bắt đầu một bài ngắn để có chuỗi ngày học đầu tiên."))),
    h("div", { class: "goal" }, h("span", {}, `Mục tiêu hôm nay: ${Math.min(today, goal)}/${goal} lượt luyện${today >= goal ? " ✅" : ""}`), EN.progressBar(today, goal))));

  const dd = S.daily.date === EN.dateStr();
  root.append(h("a", { class: "daily" + (dd ? " done" : ""), href: "#/daily" },
    h("span", { class: "dicon" }, dd ? "✅" : "🎯"),
    h("div", { class: "sbody" }, h("b", {}, dd ? "Đã xong thử thách hôm nay" : "Thử thách hôm nay"), h("small", {}, dd ? "Mai quay lại nhận thử thách mới nhé!" : "5 câu nhiều môn · nhận thêm 5 ⭐")),
    h("span", { class: "chev", "aria-hidden": "true" }, "›")));

  root.append(h("h3", {}, "Em học lớp mấy?"),
    h("div", { class: "grades" }, [1, 2, 3, 4, 5].map((n) =>
      h("button", { class: "gbtn", type: "button", "aria-pressed": String(g === n), "aria-label": `Lớp ${n}`, onclick: () => pick("kid" + n) }, h("small", {}, "Lớp"), h("b", {}, String(n))))),
    h("div", { class: "chips adult" },
      h("button", { class: "pill", type: "button", "aria-pressed": String(!g), onclick: () => { if (g) pick("a1"); } }, "🎓 Người lớn"),
      !g && EN.levels.filter((l) => !l.kids).map((l) =>
        h("button", { class: "pill", type: "button", "aria-pressed": String(l.id === S.level), onclick: () => pick(l.id) }, l.name))));

  const words = EN.words(S.level), got = words.filter((w) => (S.srs[w.id] || { box: 0 }).box >= 3).length;
  const subjects = [{ href: "#/english", cls: "s-en", icon: "🗣️", name: "Tiếng Anh", sub: `${lv.topics.length} chủ đề · ${words.length} từ`, done: got, total: words.length, unit: "từ đã thuộc" }];
  if (g) for (const k of EN.subjectsFor(g)) {
    const ts = EN.topicsOf(k, g), pr = EN.subjProgress(k, g), c = EN.SUBJ[k];
    subjects.push({ href: `#/${k}`, cls: c.cls, icon: c.icon, name: c.name, sub: ts.length ? `${ts.filter((t) => !t.adv).length} chủ đề · ${ts.filter((t) => t.adv).length} nâng cao` : "Sắp có", done: pr.done, total: pr.total, unit: "chủ đề đã luyện" });
  }
  root.append(h("h3", {}, "Môn học"), h("div", { class: "subjects" }, subjects.map((s) =>
    h("a", { class: `subj ${s.cls}`, href: s.href },
      h("div", { class: "sicon" }, s.icon),
      h("div", { class: "sbody" }, h("b", {}, s.name), h("small", {}, s.sub), EN.progressBar(s.done, s.total), h("small", {}, `${s.done}/${s.total} ${s.unit}`)),
      h("span", { class: "chev", "aria-hidden": "true" }, "›")))));
  if (!g) root.append(h("p", { class: "muted" }, "Các môn học khác dành cho Bé lớp 1–5. Chọn một lớp ở trên để học nhé."));

  const quick = [["#/flash", "🃏", `Ôn ${EN.dueCount(words)} thẻ từ vựng`]];
  const md = EN.mistakesDue(g).length;
  if (md) quick.push(["#/mistakes", "📒", `Ôn ${md} câu đã sai`]);
  if (g) quick.push(["#/learn/math~mix~basic", "🎲", "Toán 10 câu"], ["#/learn/vi~mix~basic", "✍️", "Tiếng Việt 10 câu"]);
  quick.push(["#/more", "🎯", "Luyện thêm"]);
  root.append(h("h3", {}, "Học nhanh"), h("div", { class: "quick" }, quick.map(([href, icon, t]) => h("a", { class: "qbtn", href }, h("span", {}, icon), t))));

  const games = EN.GAMES.filter((x) => g || x[0] !== "#/trace").slice(0, 4);
  root.append(h("div", { class: "row between" }, h("h3", {}, "🎮 Trò chơi"), h("a", { class: "back", href: "#/games" }, "Xem tất cả ›")),
    h("div", { class: "grid more" }, games.map(([href, icon, title, sub]) =>
      h("a", { class: "tile", href }, h("div", { class: "emoji" }, icon), h("b", {}, title), h("small", {}, sub)))));
};

/* ================= Tiến độ ================= */
EN.routes.progress = (root) => {
  const S = EN.S;
  const stat = (icon, num, label) => h("div", { class: "stat" }, h("div", { class: "emoji" }, icon), h("b", {}, String(num)), h("small", {}, label));
  root.append(h("h2", {}, "📊 Tiến độ của bạn"),
    h("div", { class: "grid stats" },
      stat("⭐", S.stars, "Sao"), stat("🔥", S.streak, "Chuỗi ngày"), stat("🏅", S.best, "Chuỗi dài nhất"),
      stat("⚡", S.xp, "Điểm XP"), stat("📘", EN.learnedCount(), "Từ đã thuộc"), stat("👀", Object.keys(S.srs).length, "Từ đã gặp")));

  root.append(h("h3", {}, "Theo cấp độ"), h("div", { class: "card" }, EN.levels.map((l) => {
    const ws = EN.words(l.id), got = ws.filter((w) => (S.srs[w.id] || { box: 0 }).box >= 3).length;
    return h("div", { class: "lvrow" }, h("div", { class: "row between" }, h("b", {}, `${l.icon} ${l.name}`), h("span", { class: "muted" }, `${got}/${ws.length} từ thuộc`)), EN.progressBar(got, ws.length));
  })));

  const gn = EN.gradeNo();
  if (gn) root.append(h("h3", {}, `Lớp ${gn}: các môn học khác`), h("div", { class: "card" }, EN.subjectsFor(gn).map((k) => {
    const pr = EN.subjProgress(k, gn);
    return h("div", { class: "lvrow" }, h("div", { class: "row between" }, h("b", {}, `${EN.SUBJ[k].icon} ${EN.SUBJ[k].name}`), h("span", { class: "muted" }, `${pr.done}/${pr.total} chủ đề`)), EN.progressBar(pr.done, pr.total));
  })));

  const days = [];
  for (let k = 13; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); days.push([d, S.history[EN.dateStr(d)] || 0]); }
  const max = Math.max(S.set.goal, ...days.map((x) => x[1]));
  root.append(h("h3", {}, "14 ngày gần đây"), h("div", { class: "card chart", role: "img", "aria-label": "Biểu đồ số lượt luyện 14 ngày gần đây" },
    days.map(([d, n]) => h("div", { class: "col", title: `${EN.dateStr(d)}: ${n} lượt` },
      h("i", { class: n >= S.set.goal ? "hit" : "", style: `height:${Math.max(3, (n / max) * 100)}%` }), h("small", {}, String(d.getDate()))))));

  root.append(h("h3", {}, "Huy hiệu"), h("div", { class: "grid badges" }, EN.BADGES.map((b) =>
    h("div", { class: "badge" + (S.badges.includes(b.id) ? "" : " locked") }, h("div", { class: "emoji" }, b.icon), h("small", {}, b.name)))));
};

/* ================= Cài đặt ================= */
EN.routes.settings = (root) => {
  const S = EN.S;
  const field = (label, control) => h("label", { class: "field" }, h("span", {}, label), control);
  const theme = h("select", { class: "input", onchange: () => { S.set.theme = theme.value; EN.save(); EN.applyTheme(); } },
    [["auto", "Theo thiết bị"], ["light", "Sáng"], ["dark", "Tối"]].map(([v, t]) => h("option", { value: v, selected: S.set.theme === v }, t)));
  const voice = h("select", { class: "input", onchange: () => { S.set.voice = voice.value; EN.save(); } });
  const fillVoices = () => {
    voice.textContent = "";
    const best = EN.bestVoice();
    voice.append(h("option", { value: "" }, best ? `Tự động (${best.name})` : "Tự động"));
    EN.voices().forEach((v) => voice.append(h("option", { value: v.name, selected: S.set.voice === v.name }, `${v.name} (${v.lang})`)));
  };
  fillVoices();
  const status = h("p", { class: "muted", "aria-live": "polite" });
  const report = () => {
    status.textContent = `Hỗ trợ đọc: ${window.speechSynthesis ? "có" : "không"} · giọng tiếng Anh: ${EN.voices().length} · lỗi gần nhất: ${EN.tts.error || "không"}`;
  };
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { fillVoices(); report(); };
  report();
  const rate = h("input", { type: "range", min: "0.5", max: "1.3", step: "0.05", value: String(S.set.rate), "aria-label": "Tốc độ đọc",
    oninput: () => { S.set.rate = +rate.value; EN.save(); } });
  const vi = h("input", { type: "checkbox", checked: S.set.vi, onchange: () => { S.set.vi = vi.checked; EN.save(); } });
  const goal = h("input", { class: "input", type: "number", min: "1", max: "200", value: String(S.set.goal),
    onchange: () => { S.set.goal = Math.max(1, Math.min(200, +goal.value || 10)); goal.value = S.set.goal; EN.save(); } });
  const file = h("input", { type: "file", accept: "application/json", hidden: true, onchange: () => {
    const f = file.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const o = JSON.parse(r.result);
        if (!o || typeof o !== "object" || typeof o.srs !== "object") throw new Error("bad");
        EN.importProfileData(o);
        EN.toast("✅ Đã khôi phục dữ liệu");
        setTimeout(() => location.reload(), 600);
      } catch (e) { EN.toast("❌ File không hợp lệ"); }
    };
    r.readAsText(f);
  } });

  root.append(h("h2", {}, "⚙️ Cài đặt"), h("section", { class: "card" },
    field("Giao diện", theme), field("Giọng đọc", voice), field("Tốc độ đọc", rate),
    field("Mục tiêu mỗi ngày (lượt)", goal),
    h("label", { class: "field row" }, vi, h("span", {}, "Hiện nghĩa tiếng Việt")),
    h("button", { class: "btn ghost", type: "button", onclick: async () => {
      status.textContent = "Đang đọc…";
      await EN.say("Hello! Let's learn English together.");
      report();
    } }, "🔊 Thử giọng"),
    status,
    h("p", { class: "muted" }, "Không nghe thấy tiếng? Trên iPhone hãy gạt công tắc chuông sang chế độ có tiếng, tăng âm lượng và thử bấm lại nút này.")));

  root.append(h("h3", {}, "Dữ liệu"), h("section", { class: "card" },
    h("p", { class: "muted" }, `Tiến độ của ${EN.profile().name} được lưu ngay trên trình duyệt của thiết bị này. Hãy sao lưu để chuyển sang thiết bị khác.`),
    h("div", { class: "row" },
      h("button", { class: "btn", type: "button", onclick: () => {
        const a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(EN.S, null, 2)], { type: "application/json" })), download: `hoc-tieng-anh-${EN.profile().name}-${EN.dateStr()}.json` });
        document.body.append(a); a.click(); a.remove();
      } }, "⬇️ Sao lưu"),
      h("button", { class: "btn", type: "button", onclick: () => file.click() }, "⬆️ Khôi phục"),
      h("button", { class: "btn bad", type: "button", onclick: () => {
        if (confirm(`Xóa toàn bộ tiến độ học của ${EN.profile().name}? Việc này không thể hoàn tác.`)) { EN.resetProfileData(); location.reload(); }
      } }, "🗑️ Xóa tiến độ"), file)));
  if (EN.extraSettings) EN.extraSettings(root);
};

/* ================= Chọn người học ================= */
EN.routes.profiles = (root) => {
  const box = h("div");
  root.append(box);
  let editing = false;

  const go = (id) => { EN.switchProfile(id); if (location.hash === "#/home") route(); else location.hash = "#/home"; };

  function form(p) {
    let avatar = p ? p.avatar : EN.AVATARS[EN.profiles.list.length % EN.AVATARS.length];
    const name = h("input", { class: "input", type: "text", maxlength: "20", placeholder: "Tên (ví dụ: Cún, Tý)", value: p ? p.name : "", "aria-label": "Tên người học" });
    const picks = h("div", { class: "chips" });
    const drawPicks = () => {
      picks.textContent = "";
      EN.AVATARS.forEach((a) => picks.append(h("button", { class: "pill", type: "button", "aria-pressed": String(a === avatar), "aria-label": `Ảnh ${a}`,
        onclick: () => { avatar = a; drawPicks(); } }, a)));
    };
    drawPicks();
    box.textContent = "";
    box.append(h("h2", {}, p ? "✏️ Sửa người học" : "➕ Thêm người học"), h("section", { class: "card" },
      h("label", { class: "field" }, h("span", {}, "Tên"), name), h("div", { class: "muted" }, "Chọn hình đại diện"), picks,
      h("div", { class: "row" },
        h("button", { class: "btn", type: "button", onclick: () => {
          const n = name.value.trim();
          if (!n) { EN.toast("Hãy nhập tên"); name.focus(); return; }
          if (EN.profiles.list.some((x) => x.name.toLowerCase() === n.toLowerCase() && (!p || x.id !== p.id))) { EN.toast("Tên này đã có rồi"); return; }
          if (p) { EN.renameProfile(p.id, n, avatar); draw(); } else go(EN.addProfile(n, avatar));
        } }, "Lưu"),
        EN.profiles.list.length > 0 && h("button", { class: "btn ghost", type: "button", onclick: draw }, "Hủy"))));
    name.focus();
  }

  function draw() {
    box.textContent = "";
    if (!EN.profiles.list.length) return form(null);
    box.append(h("h2", {}, "Ai đang học nhé? 👋"));
    box.append(h("div", { class: "grid" },
      EN.profiles.list.map((p) => h("div", { class: "tile profile" + (p.id === EN.profiles.active ? " on" : "") },
        h("button", { class: "ptap", type: "button", onclick: () => go(p.id), "aria-label": `Học với ${p.name}` },
          h("div", { class: "emoji big" }, p.avatar), h("b", {}, p.name)),
        editing && h("div", { class: "row center" },
          h("button", { class: "btn ghost", type: "button", "aria-label": `Sửa ${p.name}`, onclick: () => form(p) }, "✏️"),
          h("button", { class: "btn ghost", type: "button", "aria-label": `Xóa ${p.name}`, onclick: () => {
            if (confirm(`Xóa "${p.name}" và toàn bộ tiến độ? Việc này không thể hoàn tác.`)) { EN.deleteProfile(p.id); draw(); }
          } }, "🗑️")))),
      h("button", { class: "tile", type: "button", onclick: () => form(null) }, h("div", { class: "emoji" }, "➕"), h("b", {}, "Thêm người học"))));
    box.append(h("div", { class: "row center" },
      h("button", { class: "btn ghost", type: "button", onclick: () => { editing = !editing; draw(); } }, editing ? "Xong" : "✏️ Sửa / xóa")),
      h("p", { class: "muted center" }, "Không cần mật khẩu. Tiến độ của mỗi người được lưu riêng trên thiết bị này."));
  }
  draw();
};

/* ================= Điều hướng ================= */
function route() {
  EN.token++;
  EN.stopSpeech();
  const m = location.hash.match(/^#\/([^/]*)\/?(.*)$/) || [];
  let name = EN.routes[m[1]] ? m[1] : "home";
  if (!EN.profile()) name = "profiles";
  const root = EN.$("#app");
  root.textContent = "";
  document.body.classList.toggle("kids", EN.levelById(EN.S.level).kids);
  document.body.classList.toggle("nologin", !EN.profile());
  EN.updateHeader();
  const ENGLISH = ["english", "flash", "quiz", "listen", "speak", "dialogues", "dialogue", "words"];
  const MORE = ["more", "daily", "mistakes", "exam", "shop", "leaderboard", "parent"];
  const GAMES = ["games", "times", "trace", "dictation", "memory", "scramble", "balloon"];
  EN.ctx = ENGLISH.includes(name) ? "en" : name;
  const navOn = GAMES.includes(name) ? "games" : MORE.includes(name) ? "more" : name === "progress" || name === "settings" ? name : "home";
  document.querySelectorAll("nav a").forEach((a) => a.classList.toggle("on", a.dataset.r === navOn));
  try { EN.routes[name](root, decodeURIComponent(m[2] || "")); }
  catch (e) { console.error(e); root.append(h("p", { class: "notice" }, "Có lỗi xảy ra. Hãy tải lại trang.")); }
  window.scrollTo(0, 0);
  root.focus({ preventScroll: true });
}

EN.applyTheme();
EN.updateHeader();
window.addEventListener("hashchange", route);
route();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
})();
