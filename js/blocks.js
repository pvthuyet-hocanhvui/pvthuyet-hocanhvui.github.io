/* Xếp hình (kiểu Tetris): xoay, di chuyển và xếp các khối thành hàng */
(function () {
const { h } = EN;
const W = 10, H = 20;
const SHAPES = {
  I: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
  O: [[1, 1], [1, 1]],
  T: [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
  S: [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
  Z: [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
  J: [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
  L: [[0, 0, 1], [1, 1, 1], [0, 0, 0]]
};
const COLORS = { I: "#29c7e6", O: "#f5c518", T: "#a45be6", S: "#4cc35a", Z: "#ef5350", J: "#3d7be8", L: "#f58a1f" };
const SPEEDS = [[900, "🐢 Chậm"], [650, "🙂 Vừa"], [450, "🚀 Nhanh"]];
const POINTS = [0, 100, 300, 500, 800];
const rotate = (m) => m[0].map((_, i) => m.map((r) => r[i]).reverse());
const top = (m) => m.findIndex((r) => r.some(Boolean));

EN.routes.tetris = (root) => {
  const S = EN.S, alive = EN.alive(), tag = "games:tetris";
  let speed = +(S.times.tetrisSpeed || 650);
  const box = h("div");
  root.append(h("a", { class: "back", href: "#/games" }, "← Trò chơi"), h("h2", {}, "🧱 Xếp hình"), box);

  function setup() {
    box.textContent = "";
    const best = S.times.tetrisBest || 0;
    box.append(h("p", { class: "muted" }, "Xoay và di chuyển các khối để xếp thành hàng ngang đầy. Hàng đầy sẽ biến mất và em được điểm!"),
      h("h3", {}, "Tốc độ"),
      h("div", { class: "chips" }, SPEEDS.map(([ms, t]) => h("button", { class: "pill", type: "button", "aria-pressed": String(ms === speed),
        onclick: () => { speed = ms; S.times.tetrisSpeed = ms; EN.save(); setup(); } }, t))),
      best ? h("p", { class: "muted" }, `Điểm cao nhất: ${best}`) : null,
      h("p", { class: "muted" }, "Bàn phím: ← → di chuyển, ↑ xoay, ↓ rơi nhanh, Cách = thả xuống, P = tạm dừng."),
      h("div", { class: "row center" }, h("button", { class: "btn", type: "button", onclick: play }, "▶ Bắt đầu")));
  }

  function play() {
    const availH = Math.max(280, window.innerHeight - 360), availW = Math.max(150, Math.min(window.innerWidth, 520) - 40 - 96);
    const cell = Math.max(14, Math.min(28, Math.floor(availH / H), Math.floor(availW / W)));
    const grid = Array.from({ length: H }, () => Array(W).fill(null));
    let bag = [], cur = null, next = null, score = 0, lines = 0, level = 1, over = false, paused = false, raf = 0, last = performance.now(), acc = 0, rewardedLines = 0;

    const cv = h("canvas", { class: "tt-canvas", width: cell * W, height: cell * H, role: "img", "aria-label": "Bàn xếp hình" });
    const ctx = cv.getContext("2d");
    const nv = h("canvas", { class: "tt-next", width: 4 * cell * 0.7, height: 4 * cell * 0.7, "aria-label": "Khối tiếp theo" });
    const nctx = nv.getContext("2d");
    const info = h("div", { class: "tt-info" });
    const overlay = h("div", { class: "tt-over", hidden: true });

    const draw1 = (c, x, y, sz, color, alpha = 1) => {
      c.globalAlpha = alpha; c.fillStyle = color;
      c.beginPath(); if (c.roundRect) c.roundRect(x + 1, y + 1, sz - 2, sz - 2, sz * 0.2); else c.rect(x + 1, y + 1, sz - 2, sz - 2);
      c.fill();
      c.fillStyle = "rgba(255,255,255,.28)"; c.fillRect(x + 3, y + 3, sz - 6, Math.max(2, sz * 0.18));
      c.globalAlpha = 1;
    };
    const fits = (m, x, y) => {
      for (let r = 0; r < m.length; r++) for (let c = 0; c < m[r].length; c++) {
        if (!m[r][c]) continue;
        const nx = x + c, ny = y + r;
        if (nx < 0 || nx >= W || ny >= H) return false;
        if (ny >= 0 && grid[ny][nx]) return false;
      }
      return true;
    };
    const pull = () => {
      if (!bag.length) bag = EN.shuffle(Object.keys(SHAPES));
      return bag.pop();
    };
    const spawn = () => {
      const t = next || pull();
      next = pull();
      const m = SHAPES[t].map((r) => r.slice());
      cur = { t, m, x: Math.floor((W - m[0].length) / 2), y: -top(m) };
      if (!fits(cur.m, cur.x, cur.y)) end();
    };
    const ghostY = () => { let y = cur.y; while (fits(cur.m, cur.x, y + 1)) y++; return y; };

    function render() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "rgba(120,150,180,.12)"; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.strokeStyle = "rgba(120,150,180,.18)"; ctx.lineWidth = 1;
      for (let x = 1; x < W; x++) { ctx.beginPath(); ctx.moveTo(x * cell, 0); ctx.lineTo(x * cell, cv.height); ctx.stroke(); }
      for (let y = 1; y < H; y++) { ctx.beginPath(); ctx.moveTo(0, y * cell); ctx.lineTo(cv.width, y * cell); ctx.stroke(); }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (grid[y][x]) draw1(ctx, x * cell, y * cell, cell, COLORS[grid[y][x]]);
      if (cur && !over) {
        const gy = ghostY();
        cur.m.forEach((row, r) => row.forEach((v, c) => { if (v) { if (gy !== cur.y) draw1(ctx, (cur.x + c) * cell, (gy + r) * cell, cell, COLORS[cur.t], 0.22); } }));
        cur.m.forEach((row, r) => row.forEach((v, c) => { if (v && cur.y + r >= 0) draw1(ctx, (cur.x + c) * cell, (cur.y + r) * cell, cell, COLORS[cur.t]); }));
      }
      nctx.clearRect(0, 0, nv.width, nv.height);
      if (next) {
        const m = SHAPES[next], sz = cell * 0.7, t = top(m), rows = m.filter((r) => r.some(Boolean)).length;
        const offX = (nv.width - m[0].length * sz) / 2, offY = (nv.height - rows * sz) / 2;
        m.forEach((row, r) => row.forEach((v, c) => { if (v) draw1(nctx, offX + c * sz, offY + (r - t) * sz, sz, COLORS[next]); }));
      }
    }
    function stats() {
      info.textContent = "";
      info.append(h("div", {}, h("small", {}, "Điểm"), h("b", {}, String(score))), h("div", {}, h("small", {}, "Hàng"), h("b", {}, String(lines))),
        h("div", {}, h("small", {}, "Cấp"), h("b", {}, String(level))));
    }

    function lock() {
      cur.m.forEach((row, r) => row.forEach((v, c) => { const y = cur.y + r; if (v && y >= 0) grid[y][cur.x + c] = cur.t; }));
      let n = 0;
      for (let y = H - 1; y >= 0; y--) {
        if (grid[y].every(Boolean)) { grid.splice(y, 1); grid.unshift(Array(W).fill(null)); n++; y++; }
      }
      if (n) {
        score += POINTS[n] * level; lines += n;
        level = 1 + Math.floor(lines / 10);
        while (lines - rewardedLines >= 10) { rewardedLines += 10; EN.reward(true, tag); }
      }
      stats();
      spawn();
    }
    const move = (dx) => { if (!cur || over || paused) return; if (fits(cur.m, cur.x + dx, cur.y)) { cur.x += dx; render(); } };
    const turn = () => {
      if (!cur || over || paused) return;
      const m = rotate(cur.m);
      for (const k of [0, -1, 1, -2, 2]) if (fits(m, cur.x + k, cur.y)) { cur.m = m; cur.x += k; render(); return; }
    };
    const down = (manual) => {
      if (!cur || over || paused) return;
      if (fits(cur.m, cur.x, cur.y + 1)) { cur.y++; if (manual) score += 1; render(); stats(); }
      else lock();
    };
    const drop = () => {
      if (!cur || over || paused) return;
      const gy = ghostY(); score += (gy - cur.y) * 2; cur.y = gy; lock(); render();
    };

    function end() {
      over = true; cancelAnimationFrame(raf); document.removeEventListener("keydown", onKey);
      const best = S.times.tetrisBest || 0;
      const pct = Math.min(100, Math.round(score / 25)), st = EN.starsFor(pct);
      if (score > best) { S.times.tetrisBest = score; EN.save(); }
      EN.reward(lines >= 2, tag); EN.recordProg("games:tetris", pct);
      overlay.hidden = false; overlay.textContent = "";
      overlay.append(h("div", { class: "card center" },
        h("div", { class: "emoji big" }, st === 3 ? "🏆" : st >= 1 ? "🎉" : "💪"), h("h2", {}, "Hết chỗ rồi!"),
        h("p", {}, `${score} điểm · ${lines} hàng`), score > best && best > 0 ? h("p", {}, "🎉 Kỷ lục mới!") : null,
        h("div", { class: "stars big on" }, EN.starsText(st)),
        h("div", { class: "row center" }, h("button", { class: "btn", type: "button", onclick: play }, "Chơi lại"),
          h("a", { class: "btn ghost", href: "#/games" }, "Trò chơi khác"))));
    }

    function frame(now) {
      if (!alive() || over) { document.removeEventListener("keydown", onKey); return; }
      if (!paused) {
        acc += now - last;
        const interval = Math.max(80, speed - (level - 1) * 55);
        if (acc >= interval) { acc = 0; down(false); }
      }
      last = now;
      raf = requestAnimationFrame(frame);
    }
    function onKey(e) {
      if (!alive()) return document.removeEventListener("keydown", onKey);
      const k = e.key;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(k)) e.preventDefault();
      if (k === "ArrowLeft") move(-1); else if (k === "ArrowRight") move(1); else if (k === "ArrowUp") turn();
      else if (k === "ArrowDown") down(true); else if (k === " ") drop(); else if (k === "p" || k === "P") togglePause();
    }
    function togglePause() { paused = !paused; pauseBtn.textContent = paused ? "▶ Tiếp tục" : "⏸ Tạm dừng"; }

    // nút giữ để lặp lại
    const hold = (label, name, fn, repeat) => {
      let t1 = 0, t2 = 0;
      const stop = () => { clearTimeout(t1); clearInterval(t2); };
      const b = h("button", { class: "tt-btn", type: "button", "aria-label": name }, label);
      b.addEventListener("pointerdown", (e) => { e.preventDefault(); fn(); if (repeat) { t1 = setTimeout(() => { t2 = setInterval(() => (alive() ? fn() : stop()), 85); }, 260); } });
      for (const ev of ["pointerup", "pointerleave", "pointercancel"]) b.addEventListener(ev, stop);
      b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
      return b;
    };
    const pauseBtn = h("button", { class: "btn ghost", type: "button", onclick: togglePause }, "⏸ Tạm dừng");

    box.textContent = "";
    box.append(h("div", { class: "tt-wrap" },
      h("div", { class: "tt-board" }, cv, overlay),
      h("div", { class: "tt-side" }, h("small", {}, "Tiếp theo"), nv, info, pauseBtn)),
      h("div", { class: "tt-pad" }, hold("◀", "Sang trái", () => move(-1), true), hold("⟳", "Xoay", turn, false),
        hold("▶", "Sang phải", () => move(1), true), hold("▼", "Rơi nhanh", () => down(true), true), hold("⏬", "Thả xuống", drop, false)));
    document.addEventListener("keydown", onKey);
    stats(); spawn(); render();
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  setup();
};
})();
