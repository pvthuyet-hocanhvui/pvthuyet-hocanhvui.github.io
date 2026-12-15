/* Trang chủ, tiến độ, cài đặt, điều hướng, PWA */
(function () {
const { h } = EN;

/* ================= Trang chủ ================= */
EN.routes.home = (root) => {
  const S = EN.S, lv = EN.levelById(S.level), pool = EN.pool();
  const today = EN.todayCount(), goal = S.set.goal;
  const rerender = () => { root.textContent = ""; EN.routes.home(root); document.body.classList.toggle("kids", EN.levelById(S.level).kids); };

  root.append(h("section", { class: "card hero" },
    h("h1", {}, "Học tiếng Anh vui mỗi ngày 👋"),
    h("p", {}, S.streak > 0 ? `🔥 Bạn đã học liên tiếp ${S.streak} ngày. Giữ vững nhé!` : "Bắt đầu một bài ngắn để tạo chuỗi ngày học đầu tiên."),
    h("div", { class: "muted" }, `Mục tiêu hôm nay: ${Math.min(today, goal)}/${goal} lượt luyện${today >= goal ? " ✅" : ""}`),
    EN.progressBar(today, goal)));

  root.append(h("h3", {}, "Chọn cấp độ"),
    h("div", { class: "chips" }, EN.levels.map((l) =>
      h("button", { class: "pill", type: "button", "aria-pressed": String(l.id === S.level), title: l.desc,
        onclick: () => { S.level = l.id; S.topic = "all"; EN.save(); rerender(); } }, `${l.icon} ${l.name}`))));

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
    voice.append(h("option", { value: "" }, "Tự động"));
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
        localStorage.setItem("hoc-tieng-anh-v1", JSON.stringify(o));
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
    h("p", { class: "muted" }, "Tiến độ được lưu ngay trên trình duyệt của bạn. Hãy sao lưu để chuyển sang thiết bị khác."),
    h("div", { class: "row" },
      h("button", { class: "btn", type: "button", onclick: () => {
        const a = h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(EN.S, null, 2)], { type: "application/json" })), download: `hoc-tieng-anh-${EN.dateStr()}.json` });
        document.body.append(a); a.click(); a.remove();
      } }, "⬇️ Sao lưu"),
      h("button", { class: "btn", type: "button", onclick: () => file.click() }, "⬆️ Khôi phục"),
      h("button", { class: "btn bad", type: "button", onclick: () => {
        if (confirm("Xóa toàn bộ tiến độ học? Việc này không thể hoàn tác.")) { localStorage.removeItem("hoc-tieng-anh-v1"); location.reload(); }
      } }, "🗑️ Xóa dữ liệu"), file)));
};

/* ================= Điều hướng ================= */
function route() {
  EN.token++;
  EN.stopSpeech();
  const m = location.hash.match(/^#\/([^/]*)\/?(.*)$/) || [];
  const name = EN.routes[m[1]] ? m[1] : "home";
  const root = EN.$("#app");
  root.textContent = "";
  document.body.classList.toggle("kids", EN.levelById(EN.S.level).kids);
  document.querySelectorAll("nav a").forEach((a) => a.classList.toggle("on", a.dataset.r === (["words", "progress", "settings"].includes(name) ? name : "home")));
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
