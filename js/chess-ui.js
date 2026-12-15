/* Giao diện cờ vua: chơi với máy, gợi ý nước đi, hoàn tác */
(function () {
const { h } = EN;
const CH = window.CHESS;
const GLYPH = { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" };
const NAME = { K: "Vua", Q: "Hậu", R: "Xe", B: "Tượng", N: "Mã", P: "Tốt" };
const LEVELS = [[1, "😊 Dễ"], [2, "🙂 Vừa"], [3, "😎 Khó"]];
const back = () => h("a", { class: "back", href: "#/games" }, "← Trò chơi");
const chip = (label, on, fn) => h("button", { class: "pill", type: "button", "aria-pressed": String(on), onclick: fn }, label);

EN.routes.chess = (root) => {
  const S = EN.S, alive = EN.alive();
  let level = +(S.times.chessLevel || 2), me = S.times.chessSide === "b" ? CH.B : CH.W;
  const box = h("div");
  root.append(back(), h("h2", {}, "♞ Cờ vua"), box);

  function setup() {
    box.textContent = "";
    box.append(
      h("p", { class: "muted" }, "Em chơi với máy. Bấm vào quân cờ rồi bấm vào ô muốn đi. Quân Trắng đi trước."),
      h("h3", {}, "Em cầm quân"),
      h("div", { class: "chips" }, chip("⚪ Trắng (đi trước)", me === CH.W, () => { me = CH.W; S.times.chessSide = "w"; EN.save(); setup(); }),
        chip("⚫ Đen (đi sau)", me === CH.B, () => { me = CH.B; S.times.chessSide = "b"; EN.save(); setup(); })),
      h("h3", {}, "Độ khó của máy"),
      h("div", { class: "chips" }, LEVELS.map(([n, t]) => chip(t, n === level, () => { level = n; S.times.chessLevel = n; EN.save(); setup(); }))),
      h("details", { class: "hint-box" }, h("summary", {}, "📖 Cách đi các quân cờ"),
        h("ul", { class: "chess-help" },
          h("li", {}, "♚ Vua: đi 1 ô theo mọi hướng. Nếu bị chiếu mà không thoát được là thua (chiếu hết)."),
          h("li", {}, "♛ Hậu: đi thẳng, ngang, chéo bao xa cũng được."),
          h("li", {}, "♜ Xe: đi thẳng hoặc ngang."),
          h("li", {}, "♝ Tượng: đi chéo."),
          h("li", {}, "♞ Mã: đi hình chữ L (2 ô rồi rẽ 1 ô) và được nhảy qua quân khác."),
          h("li", {}, "♟ Tốt: đi thẳng 1 ô (lần đầu được 2 ô), ăn chéo. Đến cuối bàn thì biến thành Hậu."))),
      h("div", { class: "row center" }, h("button", { class: "btn", type: "button", onclick: play }, "▶ Bắt đầu ván cờ")));
  }

  function play() {
    let st = CH.fromFEN(CH.START_FEN), hist = [], sel = -1, dests = [], last = null, hint = null, busy = false, over = false, rewarded = false;
    const msg = h("div", { class: "chess-msg", "aria-live": "polite" });
    const board = h("div", { class: "cb", role: "grid", "aria-label": "Bàn cờ" });
    const sq = Array(64).fill(null);
    const order = me === CH.W ? [...Array(64).keys()] : [...Array(64).keys()].reverse();
    for (const s of order) {
      const light = (CH.R(s) + CH.C(s)) % 2 === 0;
      const b = h("button", { class: "cs " + (light ? "l" : "d"), type: "button", onclick: () => tap(s) });
      sq[s] = b; board.append(b);
    }
    const undoBtn = h("button", { class: "btn ghost", type: "button", onclick: undo }, "↩️ Đi lại");
    const hintBtn = h("button", { class: "btn ghost", type: "button", onclick: showHint }, "💡 Gợi ý");

    function sqName(s) { return "abcdefgh"[CH.C(s)] + (8 - CH.R(s)); }
    function draw() {
      const check = CH.inCheck(st) ? st.b.indexOf(st.t + "K") : -1;
      for (let s = 0; s < 64; s++) {
        const pc = st.b[s], el = sq[s];
        el.className = "cs " + ((CH.R(s) + CH.C(s)) % 2 === 0 ? "l" : "d")
          + (s === sel ? " sel" : "") + (last && (s === last.from || s === last.to) ? " last" : "")
          + (s === check ? " check" : "") + (hint && (s === hint.from || s === hint.to) ? " hint" : "")
          + (dests.some((m) => m.to === s) ? (pc ? " cap" : " dot") : "");
        el.textContent = pc ? GLYPH[pc[1]] + "\uFE0E" : "";
        el.dataset.side = pc ? pc[0] : "";
        el.setAttribute("aria-label", `${sqName(s)}${pc ? ", " + (pc[0] === CH.W ? "Trắng " : "Đen ") + NAME[pc[1]] : ""}`);
      }
      undoBtn.disabled = busy || hist.length === 0;
      hintBtn.disabled = busy || over || st.t !== me;
    }
    function say(t, cls) { msg.className = "chess-msg" + (cls ? " " + cls : ""); msg.textContent = t; }

    function tap(s) {
      if (busy || over || st.t !== me) return;
      const mv = dests.filter((m) => m.to === s);
      if (sel >= 0 && mv.length) { return move(mv.find((m) => m.promo === "Q") || mv[0]); }
      const pc = st.b[s];
      hint = null;
      if (pc && pc[0] === me) { sel = s; dests = CH.legal(st).filter((m) => m.from === s); }
      else { sel = -1; dests = []; }
      draw();
    }

    function move(m) {
      hist.push({ st, last });
      st = CH.make(st, m); last = { from: m.from, to: m.to }; sel = -1; dests = []; hint = null;
      afterMove();
    }

    function afterMove() {
      draw();
      const r = CH.status(st);
      if (r !== "playing") return finish(r);
      if (st.t !== me) {
        busy = true; say("🤔 Máy đang nghĩ…"); draw();
        setTimeout(() => {
          if (!alive() || over) return;
          const m = CH.bestMove(st, level);
          if (!m) return;
          hist.push({ st, last });
          st = CH.make(st, m); last = { from: m.from, to: m.to }; busy = false;
          draw();
          const r2 = CH.status(st);
          if (r2 !== "playing") return finish(r2);
          turnMsg();
        }, 450);
      } else turnMsg();
    }
    function turnMsg() {
      if (CH.inCheck(st)) say("⚠️ Vua của em đang bị chiếu! Hãy bảo vệ Vua.", "warn");
      else say(`Đến lượt em (${me === CH.W ? "quân Trắng" : "quân Đen"}).`);
    }

    function finish(r) {
      over = true; busy = false; draw();
      const tag = "games:chess", loser = st.t;
      let text, icon;
      if (r === "checkmate") {
        const won = loser !== me;
        text = won ? "🎉 Chiếu hết! Em đã thắng máy!" : "Máy đã chiếu hết. Đừng nản, thử lại nhé!";
        icon = won ? "🏆" : "💪";
        if (!rewarded) {
          rewarded = true;
          if (won) { EN.reward(true, tag); EN.addStars(level * 3); EN.recordProg(`chess:${level}`, 100); EN.toast(`🏆 +${level * 3} ⭐ vì thắng máy!`); }
          else EN.reward(false, tag);
        }
      } else {
        text = r === "stalemate" ? "Hoà cờ vì hết nước đi (hết nước nhưng không bị chiếu)." : r === "insufficient" ? "Hoà cờ vì không đủ quân để chiếu hết." : "Hoà cờ (50 nước không ăn quân, không đi tốt).";
        icon = "🤝";
        if (!rewarded) { rewarded = true; EN.reward(true, tag); }
      }
      say(`${icon} ${text}`, "end");
    }

    function undo() {
      if (busy || !hist.length) return;
      let e = hist.pop();
      // nếu nước vừa quay lại là của máy thì bỏ luôn nước của người chơi trước đó
      if (e.st.t !== me && hist.length) e = hist.pop();
      st = e.st; last = e.last; sel = -1; dests = []; hint = null; over = false;
      if (st.t !== me) return afterMove();
      draw(); turnMsg();
    }

    function showHint() {
      if (busy || over || st.t !== me) return;
      const m = CH.bestMove(st, 2);
      if (!m) return;
      hint = { from: m.from, to: m.to }; sel = -1; dests = [];
      draw(); say("💡 Máy gợi ý: đi quân ở ô sáng vàng tới ô sáng vàng kia.");
      setTimeout(() => { if (alive()) { hint = null; draw(); } }, 3500);
    }

    box.textContent = "";
    box.append(msg, board, h("div", { class: "row center" }, undoBtn, hintBtn,
      h("button", { class: "btn ghost", type: "button", onclick: () => { if (!hist.length || over || confirm("Bỏ ván cờ này và chơi lại?")) setup(); } }, "🔄 Ván mới")));
    draw();
    if (me === CH.B) afterMove(); else turnMsg();
  }
  setup();
};
})();
