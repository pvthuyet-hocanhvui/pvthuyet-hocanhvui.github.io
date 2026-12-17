/* Robot lập trình: bé lắp ráp robot rồi ghép các khối lệnh (tiến, quay, lặp) để đưa robot về đích.
 * Làm quen tư duy lập trình: tuần tự, vòng lặp, tối ưu số khối lệnh. Không cần kéo thả, chỉ cần chạm. */
(function () {
const { h } = EN;
const NS = "http://www.w3.org/2000/svg";

/* ================= Các màn chơi =================
 * map: '#' tường, '.' ô trống, 'S' xuất phát, 'F' cờ về đích, '*' ngôi sao (phải nhặt hết trước khi về đích)
 * dir: hướng ban đầu (0 lên, 1 phải, 2 xuống, 3 trái); par: số khối lệnh gọn nhất;
 * rep: có dùng khối lặp; max: số khối tối đa; sol: lời giải mẫu (dùng để kiểm thử). */
const F = { t: "F" }, L = { t: "L" }, R = { t: "R" };
const rep = (n, ...body) => ({ t: "rep", n, body });
const LEVELS = [
  { id: 1, world: 1, name: "Đi thẳng", dir: 1, rep: false, max: 6, par: 4,
    map: [".....", "S...F", "....."], hint: "Dùng khối ⬆ Tiến để robot đi từng bước tới cờ 🏁.", sol: [F, F, F, F] },
  { id: 2, world: 1, name: "Rẽ một lần", dir: 1, rep: false, max: 10, par: 8,
    map: ["....F", ".....", ".....", "S...."], hint: "Đi sang phải rồi quay trái ↶ để đi lên.", sol: [F, F, F, F, L, F, F, F] },
  { id: 3, world: 1, name: "Tránh tường", dir: 1, rep: false, max: 10, par: 8,
    map: ["S.#..", "..#..", "....F"], hint: "Rẽ phải ↷ để đi xuống, rồi quay trái ↶ để đi sang phải.", sol: [R, F, F, L, F, F, F, F] },
  { id: 4, world: 1, name: "Nhặt ngôi sao", dir: 1, rep: false, max: 14, par: 11,
    map: ["S...F", ".###.", ".*..."], hint: "Phải nhặt ngôi sao ⭐ trước khi về cờ 🏁.", sol: [R, F, F, L, F, F, F, F, L, F, F] },
  { id: 5, world: 2, name: "Lặp đi lặp lại", dir: 1, rep: true, max: 3, par: 2,
    map: [".......", ".......", "S.....F"], hint: "Thay vì đặt 6 khối Tiến, hãy dùng khối 🔁 Lặp ×6 rồi bỏ khối Tiến vào trong.", sol: [rep(6, F)] },
  { id: 6, world: 2, name: "Cầu thang", dir: 1, rep: true, max: 6, par: 5,
    map: ["####F", "###..", "##..#", "#..##", "S.###"], hint: "Mỗi bậc thang giống nhau: Tiến, quay trái, Tiến, quay phải. Hãy lặp nhóm này.", sol: [rep(4, F, L, F, R)] },
  { id: 7, world: 2, name: "Hai vòng lặp", dir: 1, rep: true, max: 6, par: 5,
    map: ["S....", ".###.", ".###.", "....F"], hint: "Dùng một khối lặp để đi ngang, một khối lặp khác để đi xuống.", sol: [rep(4, F), R, rep(3, F)] },
  { id: 8, world: 2, name: "Con rắn", dir: 1, rep: true, max: 9, par: 8,
    map: ["S....", "####.", "F.*.."], hint: "Đi sang phải, xuống, rồi quay lại: cần ba nhóm lặp.", sol: [rep(4, F), R, rep(2, F), R, rep(4, F)] },
  { id: 9, world: 3, name: "Vòng quanh hồ", dir: 1, rep: true, max: 10, par: 8,
    map: ["S...*", "F###.", ".###.", ".###.", "*...*"], hint: "Ba cạnh hồ giống nhau: lặp nhóm [Tiến ×4, quay phải] 3 lần, rồi đi thêm.", sol: [rep(3, F, F, F, F, R), rep(3, F)] },
  { id: 10, world: 3, name: "Bậc thang dài", dir: 1, rep: true, max: 10, par: 8,
    map: ["######F", "######*", "####...", "##..*##", "S..####"], hint: "Mỗi bậc: Tiến, Tiến, quay trái, Tiến, quay phải. Lặp 3 lần rồi lên đích.", sol: [rep(3, F, F, L, F, R), L, F] }
];
const WORLDS = { 1: "Thế giới 1 – Tuần tự", 2: "Thế giới 2 – Vòng lặp", 3: "Thế giới 3 – Thử thách" };
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];

const parse = (lv) => {
  const rows = lv.map, H = rows.length, W = rows[0].length, cells = [], stars = new Set();
  let start = null, flag = null;
  rows.forEach((r, y) => [...r].forEach((c, x) => {
    if (c === "S") start = { x, y };
    if (c === "F") flag = { x, y };
    if (c === "*") stars.add(x + "," + y);
  }));
  for (let y = 0; y < H; y++) cells.push([...rows[y]].map((c) => c === "#"));
  return { W, H, wall: cells, start, flag, stars };
};

const flatten = (prog) => {
  const out = [];
  for (const b of prog) {
    if (b.t === "rep") { for (let i = 0; i < b.n; i++) for (const c of b.body) out.push(c.t); } else out.push(b.t);
  }
  return out;
};
const countBlocks = (prog) => prog.reduce((n, b) => n + 1 + (b.t === "rep" ? b.body.length : 0), 0);

// Chạy chương trình: trả về từng bước và kết quả
function simulate(lv, prog) {
  const m = parse(lv);
  let { x, y } = m.start, d = lv.dir;
  const got = new Set(), trace = [{ x, y, d, got: 0, ev: "start" }];
  const cmds = flatten(prog);
  if (!cmds.length) return { trace, result: "empty", got: 0, total: m.stars.size };
  if (cmds.length > 400) return { trace, result: "toolong", got: 0, total: m.stars.size };
  for (const c of cmds) {
    if (c === "L") d = (d + 3) % 4;
    else if (c === "R") d = (d + 1) % 4;
    else {
      const nx = x + DX[d], ny = y + DY[d];
      if (nx < 0 || ny < 0 || nx >= m.W || ny >= m.H || m.wall[ny][nx]) {
        trace.push({ x, y, d, got: got.size, ev: "bump" });
        return { trace, result: "bump", got: got.size, total: m.stars.size };
      }
      x = nx; y = ny;
      if (m.stars.has(x + "," + y)) got.add(x + "," + y);
    }
    trace.push({ x, y, d, got: got.size, ev: c === "F" ? "move" : "turn" });
  }
  const atFlag = x === m.flag.x && y === m.flag.y;
  const result = !atFlag ? "far" : got.size < m.stars.size ? "stars" : "win";
  return { trace, result, got: got.size, total: m.stars.size };
}
const starsFor = (lv, prog) => { const n = countBlocks(prog); return n <= lv.par ? 3 : n <= lv.par + 2 ? 2 : 1; };

EN.robot = { LEVELS, simulate, countBlocks, starsFor, parse };

/* ================= Lưu trạng thái ================= */
const state = () => EN.S.robot || (EN.S.robot = { lv: {}, parts: { head: 0, body: 0, legs: 0, color: 0 } });
const done = () => Object.values(state().lv).filter((s) => s > 0).length;
const unlocked = (id) => id === 1 || (state().lv[id - 1] || 0) > 0;

/* ================= Hình robot (SVG ghép từ các bộ phận) ================= */
const PARTS = {
  head: [["Vuông", 0], ["Tròn", 2], ["Ăng-ten", 5], ["Tai mèo", 8]],
  body: [["Hộp", 0], ["Tròn", 3], ["Màn hình", 6], ["Bánh răng", 9]],
  legs: [["Bánh xe", 0], ["Chân", 4], ["Xích", 7], ["Tên lửa", 10]],
  color: [["Xanh dương", 0, "#4c8bf5"], ["Đỏ", 0, "#ef5350"], ["Xanh lá", 1, "#43a047"], ["Cam", 3, "#f5a623"], ["Tím", 6, "#ab47bc"], ["Ngọc", 9, "#26c6da"]]
};
const el = (tag, attrs, ...kids) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v);
  kids.forEach((k) => e.append(k));
  return e;
};
function robotSVG(p, size) {
  const c = PARTS.color[p.color][2], dark = "#263238", light = "#ffffff";
  const g = el("g", {});
  // chân / bánh
  if (p.legs === 0) g.append(el("circle", { cx: 21, cy: 58, r: 7, fill: dark }), el("circle", { cx: 39, cy: 58, r: 7, fill: dark }), el("circle", { cx: 21, cy: 58, r: 2.5, fill: "#b0bec5" }), el("circle", { cx: 39, cy: 58, r: 2.5, fill: "#b0bec5" }));
  if (p.legs === 1) g.append(el("rect", { x: 19, y: 50, width: 7, height: 13, rx: 2, fill: dark }), el("rect", { x: 34, y: 50, width: 7, height: 13, rx: 2, fill: dark }), el("rect", { x: 15, y: 62, width: 13, height: 5, rx: 2, fill: dark }), el("rect", { x: 32, y: 62, width: 13, height: 5, rx: 2, fill: dark }));
  if (p.legs === 2) g.append(el("rect", { x: 10, y: 52, width: 40, height: 13, rx: 6, fill: dark }), el("circle", { cx: 18, cy: 58.5, r: 3, fill: "#78909c" }), el("circle", { cx: 30, cy: 58.5, r: 3, fill: "#78909c" }), el("circle", { cx: 42, cy: 58.5, r: 3, fill: "#78909c" }));
  if (p.legs === 3) g.append(el("polygon", { points: "20,50 28,50 24,66", fill: "#ff9800" }), el("polygon", { points: "32,50 40,50 36,66", fill: "#ff9800" }), el("polygon", { points: "22,50 26,50 24,60", fill: "#ffeb3b" }), el("polygon", { points: "34,50 38,50 36,60", fill: "#ffeb3b" }));
  // thân
  if (p.body === 1) g.append(el("ellipse", { cx: 30, cy: 38, rx: 17, ry: 13, fill: c, stroke: dark, "stroke-width": 2 }));
  else g.append(el("rect", { x: 13, y: 26, width: 34, height: 24, rx: 4, fill: c, stroke: dark, "stroke-width": 2 }));
  if (p.body === 2) g.append(el("rect", { x: 19, y: 30, width: 22, height: 12, rx: 2, fill: "#cfe9ff", stroke: dark, "stroke-width": 1.5 }), el("path", { d: "M22 38 l4 -4 l4 3 l5 -5", stroke: "#1976d2", "stroke-width": 1.5, fill: "none" }));
  if (p.body === 3) g.append(el("circle", { cx: 30, cy: 38, r: 7, fill: "none", stroke: dark, "stroke-width": 3, "stroke-dasharray": "3 2" }), el("circle", { cx: 30, cy: 38, r: 2.5, fill: dark }));
  if (p.body === 0 || p.body === 1) g.append(el("circle", { cx: 24, cy: 40, r: 2.5, fill: light }), el("circle", { cx: 30, cy: 40, r: 2.5, fill: "#ffeb3b" }), el("circle", { cx: 36, cy: 40, r: 2.5, fill: light }));
  // tay
  g.append(el("rect", { x: 6, y: 28, width: 6, height: 16, rx: 3, fill: dark }), el("rect", { x: 48, y: 28, width: 6, height: 16, rx: 3, fill: dark }));
  // đầu
  if (p.head === 1) g.append(el("circle", { cx: 30, cy: 15, r: 13, fill: c, stroke: dark, "stroke-width": 2 }));
  else g.append(el("rect", { x: 16, y: 3, width: 28, height: 22, rx: 5, fill: c, stroke: dark, "stroke-width": 2 }));
  if (p.head === 2) g.append(el("line", { x1: 30, y1: 3, x2: 30, y2: -3, stroke: dark, "stroke-width": 2 }), el("circle", { cx: 30, cy: -4, r: 3, fill: "#ef5350" }));
  if (p.head === 3) g.append(el("polygon", { points: "17,5 17,-4 25,3", fill: c, stroke: dark, "stroke-width": 2 }), el("polygon", { points: "43,5 43,-4 35,3", fill: c, stroke: dark, "stroke-width": 2 }));
  g.append(el("circle", { cx: 24, cy: 14, r: 4, fill: light, stroke: dark, "stroke-width": 1.5 }), el("circle", { cx: 36, cy: 14, r: 4, fill: light, stroke: dark, "stroke-width": 1.5 }),
    el("circle", { cx: 24, cy: 14, r: 1.7, fill: dark }), el("circle", { cx: 36, cy: 14, r: 1.7, fill: dark }), el("path", { d: "M24 20 q6 4 12 0", stroke: dark, "stroke-width": 1.8, fill: "none", "stroke-linecap": "round" }));
  return el("svg", { viewBox: "0 -8 60 78", width: size, height: Math.round(size * 1.3), role: "img", "aria-label": "Robot" }, g);
}
const myParts = () => { const p = state().parts; return { head: p.head | 0, body: p.body | 0, legs: p.legs | 0, color: p.color | 0 }; };

/* ================= Màn chọn màn chơi ================= */
EN.routes.robot = (root, arg = "") => {
  const id = parseInt(arg, 10);
  const lv = LEVELS.find((x) => x.id === id);
  if (lv && unlocked(lv.id)) return play(root, lv);
  const back = h("a", { class: "back", href: "#/games" }, "← Trò chơi");
  root.append(back, h("h2", {}, "🤖 Robot lập trình"),
    h("p", { class: "muted" }, "Ghép các khối lệnh để đưa robot tới cờ 🏁 và nhặt hết ngôi sao ⭐. Ít khối lệnh hơn thì được nhiều sao hơn!"),
    h("div", { class: "robot-hero card" }, h("div", { class: "robot-preview" }, robotSVG(myParts(), 90)),
      h("div", {}, h("b", {}, `Đã qua ${done()}/${LEVELS.length} màn`), h("p", { class: "muted" }, "Qua nhiều màn sẽ mở thêm bộ phận robot mới."),
        h("a", { class: "btn", href: "#/robotbuild" }, "🔧 Lắp ráp robot"))));
  for (const w of [1, 2, 3]) {
    root.append(h("h3", {}, WORLDS[w]),
      h("div", { class: "robot-levels" }, LEVELS.filter((x) => x.world === w).map((x) => {
        const s = state().lv[x.id] || 0, open = unlocked(x.id);
        const a = h(open ? "a" : "div", { class: "robot-level" + (open ? "" : " lock") + (s ? " done" : ""), href: open ? `#/robot/${x.id}` : null, "aria-disabled": open ? null : "true" },
          h("b", {}, open ? String(x.id) : "🔒"), h("small", {}, x.name), h("span", { class: "rs" }, s ? "⭐".repeat(s) + "☆".repeat(3 - s) : "☆☆☆"));
        return a;
      })));
  }
};

/* ================= Chơi một màn ================= */
function play(root, lv) {
  const alive = EN.alive(), m = parse(lv), tag = "games:robot";
  const parts = myParts();
  const cell = Math.max(34, Math.min(64, Math.floor((Math.min(window.innerWidth, 520) - 48) / m.W)));
  let prog = [], target = -1, running = false, timer = 0;

  root.append(h("a", { class: "back", href: "#/robot" }, "← Các màn chơi"), h("h2", {}, `🤖 Màn ${lv.id}: ${lv.name}`));

  const info = h("p", { class: "muted", "aria-live": "polite" });
  const msg = h("div", { class: "fb", "aria-live": "polite" });
  const boardEl = h("div", { class: "robot-board", style: `--cols:${m.W};--cell:${cell}px`, role: "img", "aria-label": `Bản đồ ${m.W} cột, ${m.H} hàng` });
  const sprite = h("div", { class: "robot-sprite", style: `width:${cell}px;height:${cell}px` });
  const arrow = h("div", { class: "robot-arrow", "aria-hidden": "true" }, "▲");
  sprite.append(h("div", { class: "robot-body" }, robotSVG(parts, cell * 0.72)), arrow);
  const starEls = new Map();
  for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
    const c = h("div", { class: "robot-cell" + (m.wall[y][x] ? " wall" : "") }, m.wall[y][x] ? "🧱" : "");
    if (m.flag.x === x && m.flag.y === y) c.append(h("span", { class: "flag" }, "🏁"));
    if (m.stars.has(x + "," + y)) { const s = h("span", { class: "star" }, "⭐"); starEls.set(x + "," + y, s); c.append(s); }
    boardEl.append(c);
  }
  boardEl.append(sprite);

  // Góc quay cộng dồn để robot luôn quay theo đường ngắn nhất, không xoay ngược cả vòng
  let angle = lv.dir * 90;
  const setArrow = (instant) => {
    arrow.style.transition = instant ? "none" : "";
    arrow.style.transform = `rotate(${angle}deg)`;
    if (instant) void arrow.offsetWidth;
  };
  const place = (st, instant) => {
    sprite.style.transition = instant ? "none" : "";
    sprite.style.transform = `translate(${st.x * cell}px,${st.y * cell}px)`;
    angle += (((st.d * 90 - angle) % 360) + 540) % 360 - 180;
    setArrow(instant);
  };
  const resetBoard = () => {
    starEls.forEach((s) => s.classList.remove("got"));
    angle = lv.dir * 90;
    place({ x: m.start.x, y: m.start.y, d: lv.dir }, true);
  };
  resetBoard();

  const holder = h("div", { class: "robot-prog", "aria-label": "Chương trình của robot" });
  const palette = h("div", { class: "robot-palette" });
  const used = h("b", {});
  const runBtn = h("button", { class: "btn good", type: "button", onclick: run }, "▶ Chạy");
  const clearBtn = h("button", { class: "btn ghost", type: "button", onclick: () => { if (!running) { prog = []; target = -1; msg.className = "fb"; msg.textContent = ""; resetBoard(); draw(); } } }, "🗑️ Xóa hết");
  const hintBtn = h("button", { class: "btn ghost", type: "button", onclick: () => { info.textContent = "💡 " + lv.hint; } }, "💡 Gợi ý");

  const LABEL = { F: "⬆ Tiến", L: "↶ Quay trái", R: "↷ Quay phải" };
  const add = (t, n) => {
    if (running) return;
    if (countBlocks(prog) >= lv.max) { EN.toast(`Chỉ được dùng tối đa ${lv.max} khối`); return; }
    if (t === "rep") { prog.push({ t: "rep", n, body: [] }); target = prog.length - 1; }
    else if (target >= 0 && prog[target]) prog[target].body.push({ t });
    else prog.push({ t });
    draw();
  };
  const blk = (b, onRemove, cls = "") => h("button", { class: `rb rb-${b.t} ${cls}`, type: "button", "aria-label": `Xóa khối ${LABEL[b.t] || "lặp"}`, onclick: onRemove }, LABEL[b.t]);

  function draw() {
    holder.textContent = "";
    if (!prog.length) holder.append(h("span", { class: "placeholder" }, "Chạm vào các khối bên dưới để ghép chương trình"));
    prog.forEach((b, i) => {
      if (b.t !== "rep") return holder.append(blk(b, () => { if (!running) { prog.splice(i, 1); if (target >= prog.length) target = -1; draw(); } }));
      const box = h("div", { class: "rb-rep" + (target === i ? " on" : ""), role: "group", "aria-label": `Lặp ${b.n} lần` },
        h("button", { class: "rb-head", type: "button", "aria-label": `Chọn khối lặp ×${b.n} để thêm khối vào trong`, onclick: () => { if (!running) { target = target === i ? -1 : i; draw(); } } }, `🔁 Lặp ×${b.n}`),
        h("div", { class: "rb-body" }, b.body.length ? b.body.map((c, j) => blk(c, () => { if (!running) { b.body.splice(j, 1); draw(); } })) : h("span", { class: "placeholder" }, "Thêm khối vào đây")),
        h("button", { class: "rb-del", type: "button", "aria-label": "Xóa khối lặp", onclick: () => { if (!running) { prog.splice(i, 1); target = -1; draw(); } } }, "✕"));
      holder.append(box);
    });
    used.textContent = `Khối: ${countBlocks(prog)}/${lv.max}`;
    outBtn.hidden = target < 0;
    info.textContent = target >= 0 ? "Đang thêm khối vào trong khối lặp. Chạm vào 🔁 để quay ra ngoài." : "";
  }

  const outBtn = h("button", { class: "rb rb-out", type: "button", hidden: true, onclick: () => { if (!running) { target = -1; draw(); } } }, "↩ Ra khỏi khối lặp");
  palette.append(...["F", "L", "R"].map((t) => h("button", { class: `rb rb-${t} big`, type: "button", onclick: () => add(t) }, LABEL[t])), outBtn);
  if (lv.rep) palette.append(h("div", { class: "rb-reps" }, h("span", { class: "muted" }, "Khối lặp:"), ...[2, 3, 4, 5, 6].map((n) =>
    h("button", { class: "rb rb-rep-add", type: "button", onclick: () => add("rep", n) }, `🔁×${n}`))));

  function stop() { clearTimeout(timer); running = false; runBtn.disabled = false; clearBtn.disabled = false; }

  function run() {
    if (running) return;
    msg.className = "fb"; msg.textContent = "";
    resetBoard();
    const out = simulate(lv, prog);
    if (out.result === "empty") { msg.className = "fb bad"; msg.textContent = "Hãy ghép vài khối lệnh trước nhé!"; return; }
    running = true; runBtn.disabled = true; clearBtn.disabled = true;
    boardEl.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    let i = 0;
    const gotSoFar = new Set();
    const tick = () => {
      if (!alive()) return;
      i++;
      if (i >= out.trace.length) { stop(); return finish(out); }
      const st = out.trace[i];
      if (st.ev === "bump") { sprite.classList.add("bump"); setTimeout(() => sprite.classList.remove("bump"), 350); }
      else place(st);
      if (m.stars.has(st.x + "," + st.y) && !gotSoFar.has(st.x + "," + st.y) && st.ev === "move") { gotSoFar.add(st.x + "," + st.y); starEls.get(st.x + "," + st.y).classList.add("got"); }
      timer = setTimeout(tick, st.ev === "turn" ? 320 : 450);
    };
    timer = setTimeout(tick, 250);
  }

  function finish(out) {
    if (out.result === "win") {
      const s = starsFor(lv, prog), st = state(), prev = st.lv[lv.id] || 0;
      st.lv[lv.id] = Math.max(prev, s);
      EN.reward(true, tag);
      EN.recordProg("games:robot:" + lv.id, Math.round((s / 3) * 100));
      if (s > prev) EN.addStars(s - prev);
      EN.save();
      const nextLv = LEVELS.find((x) => x.id === lv.id + 1);
      const newParts = prev === 0 ? [...PARTS.head, ...PARTS.body, ...PARTS.legs, ...PARTS.color].filter((p) => p[1] === done()).length : 0;
      msg.className = "fb good";
      msg.textContent = "";
      msg.append(h("div", {}, h("b", {}, s === 3 ? "🏆 Tuyệt vời! Chương trình rất gọn!" : s === 2 ? "🎉 Giỏi lắm! Còn có thể gọn hơn." : "✅ Robot đã về đích!"),
        h("div", { class: "stars big on" }, "⭐".repeat(s) + "☆".repeat(3 - s)),
        h("div", { class: "muted" }, `Em dùng ${countBlocks(prog)} khối (mục tiêu 3 sao: ${lv.par} khối trở xuống).`),
        newParts ? h("div", {}, "🔓 Có bộ phận robot mới trong phần Lắp ráp!") : null,
        h("div", { class: "row center" }, nextLv ? h("a", { class: "btn", href: `#/robot/${nextLv.id}` }, "Màn tiếp ➜") : h("a", { class: "btn", href: "#/robot" }, "Hoàn thành tất cả!"),
          h("button", { class: "btn ghost", type: "button", onclick: () => { msg.className = "fb"; msg.textContent = ""; resetBoard(); } }, "↺ Chơi lại màn này"))));
      return;
    }
    const reason = { bump: "💥 Robot đâm vào tường! Hãy kiểm tra lại các khối.", far: "🏁 Robot chưa đến cờ. Hãy thêm hoặc sửa khối lệnh.", stars: `⭐ Em chưa nhặt hết sao (${out.got}/${out.total}) trước khi về cờ.`, toolong: "Chương trình quá dài, hãy rút gọn lại." }[out.result];
    msg.className = "fb bad"; msg.textContent = reason;
    EN.reward(false, tag);
  }

  root.append(info, boardEl, h("div", { class: "row between" }, used, h("span", { class: "muted" }, "🏁 về đích" + (m.stars.size ? ` · ⭐ ${m.stars.size}` : ""))),
    h("div", { class: "card" }, h("h3", {}, "Chương trình"), holder), palette,
    h("div", { class: "row center" }, runBtn, clearBtn, hintBtn), msg);
  draw();
  const stopOnLeave = () => { clearTimeout(timer); window.removeEventListener("hashchange", stopOnLeave); };
  window.addEventListener("hashchange", stopOnLeave);
}

/* ================= Lắp ráp robot ================= */
EN.routes.robotbuild = (root) => {
  const st = state(), cleared = done();
  const cur = myParts();
  const box = h("div");
  root.append(h("a", { class: "back", href: "#/robot" }, "← Robot lập trình"), h("h2", {}, "🔧 Lắp ráp robot"),
    h("p", { class: "muted" }, `Chọn các bộ phận cho robot của em. Đã qua ${cleared} màn. Qua thêm màn để mở khóa bộ phận mới!`), box);
  const KIND = { head: "Đầu", body: "Thân", legs: "Chân", color: "Màu sắc" };
  function draw() {
    box.textContent = "";
    box.append(h("div", { class: "robot-preview big card center" }, robotSVG(cur, 150)));
    for (const k of ["head", "body", "legs", "color"]) {
      box.append(h("h3", {}, KIND[k]), h("div", { class: "chips" }, PARTS[k].map((p, i) => {
        const open = cleared >= p[1];
        return h("button", { class: "pill", type: "button", disabled: !open, "aria-pressed": String(cur[k] === i),
          onclick: () => { cur[k] = i; st.parts[k] = i; EN.save(); draw(); } }, open ? p[0] : `🔒 Qua ${p[1]} màn`);
      })));
    }
    box.append(h("div", { class: "row center" }, h("a", { class: "btn", href: "#/robot" }, "Chơi tiếp ➜")));
  }
  draw();
};
})();
