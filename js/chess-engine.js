/* Bộ máy cờ vua: luật đầy đủ (nhập thành, bắt tốt qua đường, phong cấp, chiếu hết, hoà) và máy đánh cờ */
(function (root) {
const W = "w", B = "b";
const R = (s) => s >> 3, C = (s) => s & 7;
const OPP = (t) => (t === W ? B : W);
const VAL = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0 };
const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const KN = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
const KG = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]], ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];

function fromFEN(fen) {
  const p = fen.trim().split(/\s+/), b = Array(64).fill(null);
  let s = 0;
  for (const ch of p[0]) {
    if (ch === "/") continue;
    if (/\d/.test(ch)) s += +ch;
    else { b[s++] = (ch === ch.toUpperCase() ? W : B) + ch.toUpperCase(); }
  }
  const ep = p[3] && p[3] !== "-" ? (8 - +p[3][1]) * 8 + "abcdefgh".indexOf(p[3][0]) : -1;
  const c = p[2] || "-";
  return { b, t: p[1] === "b" ? B : W, c: { K: c.includes("K"), Q: c.includes("Q"), k: c.includes("k"), q: c.includes("q") }, ep, hm: +(p[4] || 0), fm: +(p[5] || 1) };
}

function attacked(b, s, by) {
  const r = R(s), c = C(s);
  const dr = by === W ? 1 : -1; // quân tốt của bên `by` ở hàng r+dr tấn công xuống ô (r, c)
  for (const dc of [-1, 1]) {
    const rr = r + dr, cc = c + dc;
    if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === by + "P") return true;
  }
  for (const [a, d] of KN) {
    const rr = r + a, cc = c + d;
    if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === by + "N") return true;
  }
  for (const [a, d] of KG) {
    const rr = r + a, cc = c + d;
    if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === by + "K") return true;
  }
  for (const [a, d] of DIAG) {
    let rr = r + a, cc = c + d;
    while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
      const x = b[rr * 8 + cc];
      if (x) { if (x[0] === by && (x[1] === "B" || x[1] === "Q")) return true; break; }
      rr += a; cc += d;
    }
  }
  for (const [a, d] of ORTH) {
    let rr = r + a, cc = c + d;
    while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
      const x = b[rr * 8 + cc];
      if (x) { if (x[0] === by && (x[1] === "R" || x[1] === "Q")) return true; break; }
      rr += a; cc += d;
    }
  }
  return false;
}
const kingSq = (b, t) => b.indexOf(t + "K");
const inCheck = (st, t = st.t) => { const k = kingSq(st.b, t); return k >= 0 && attacked(st.b, k, OPP(t)); };

function pseudo(st) {
  const { b, t } = st, out = [];
  const add = (from, to, extra) => out.push(Object.assign({ from, to }, extra));
  for (let s = 0; s < 64; s++) {
    const pc = b[s];
    if (!pc || pc[0] !== t) continue;
    const k = pc[1], r = R(s), c = C(s);
    if (k === "P") {
      const dir = t === W ? -1 : 1, start = t === W ? 6 : 1, last = t === W ? 0 : 7;
      const one = (r + dir) * 8 + c;
      if (r + dir >= 0 && r + dir < 8 && !b[one]) {
        if (r + dir === last) for (const pr of "QRBN") add(s, one, { promo: pr });
        else {
          add(s, one);
          const two = (r + 2 * dir) * 8 + c;
          if (r === start && !b[two]) add(s, two, { double: true });
        }
      }
      for (const dc of [-1, 1]) {
        const cc = c + dc, rr = r + dir;
        if (cc < 0 || cc > 7 || rr < 0 || rr > 7) continue;
        const to = rr * 8 + cc, tg = b[to];
        if (tg && tg[0] !== t) {
          if (rr === last) for (const pr of "QRBN") add(s, to, { promo: pr });
          else add(s, to);
        } else if (!tg && to === st.ep) add(s, to, { ep: true });
      }
    } else if (k === "N" || k === "K") {
      for (const [a, d] of k === "N" ? KN : KG) {
        const rr = r + a, cc = c + d;
        if (rr < 0 || rr > 7 || cc < 0 || cc > 7) continue;
        const to = rr * 8 + cc;
        if (!b[to] || b[to][0] !== t) add(s, to);
      }
      if (k === "K") {
        const home = t === W ? 60 : 4;
        if (s === home && !attacked(b, s, OPP(t))) {
          const ks = t === W ? st.c.K : st.c.k, qs = t === W ? st.c.Q : st.c.q;
          if (ks && !b[s + 1] && !b[s + 2] && b[s + 3] === t + "R" && !attacked(b, s + 1, OPP(t))) add(s, s + 2, { castle: "K" });
          if (qs && !b[s - 1] && !b[s - 2] && !b[s - 3] && b[s - 4] === t + "R" && !attacked(b, s - 1, OPP(t))) add(s, s - 2, { castle: "Q" });
        }
      }
    } else {
      const dirs = k === "B" ? DIAG : k === "R" ? ORTH : DIAG.concat(ORTH);
      for (const [a, d] of dirs) {
        let rr = r + a, cc = c + d;
        while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
          const to = rr * 8 + cc;
          if (b[to]) { if (b[to][0] !== t) add(s, to); break; }
          add(s, to);
          rr += a; cc += d;
        }
      }
    }
  }
  return out;
}

function make(st, m) {
  const b = st.b.slice(), t = st.t, pc = b[m.from], c = Object.assign({}, st.c);
  const cap = b[m.to];
  b[m.to] = pc; b[m.from] = null;
  if (m.ep) b[m.to + (t === W ? 8 : -8)] = null;
  if (m.promo) b[m.to] = t + m.promo;
  if (m.castle === "K") { b[m.to - 1] = b[m.to + 1]; b[m.to + 1] = null; }
  if (m.castle === "Q") { b[m.to + 1] = b[m.to - 2]; b[m.to - 2] = null; }
  if (pc[1] === "K") { if (t === W) { c.K = c.Q = false; } else { c.k = c.q = false; } }
  for (const s of [m.from, m.to]) {
    if (s === 63) c.K = false; if (s === 56) c.Q = false; if (s === 7) c.k = false; if (s === 0) c.q = false;
  }
  return { b, t: OPP(t), c, ep: m.double ? (m.from + m.to) >> 1 : -1, hm: pc[1] === "P" || cap ? 0 : st.hm + 1, fm: st.fm + (t === B ? 1 : 0) };
}

function legal(st) {
  const out = [];
  for (const m of pseudo(st)) {
    const ns = make(st, m);
    if (!inCheck(ns, st.t)) out.push(m);
  }
  return out;
}

function insufficient(b) {
  const rest = b.filter((x) => x && x[1] !== "K");
  if (!rest.length) return true;
  if (rest.length === 1 && (rest[0][1] === "B" || rest[0][1] === "N")) return true;
  return false;
}
// "playing" | "checkmate" | "stalemate" | "draw50" | "insufficient"
function status(st) {
  const ms = legal(st);
  if (!ms.length) return inCheck(st) ? "checkmate" : "stalemate";
  if (insufficient(st.b)) return "insufficient";
  if (st.hm >= 100) return "draw50";
  return "playing";
}

function perft(st, d) {
  if (d === 0) return 1;
  let n = 0;
  for (const m of legal(st)) n += perft(make(st, m), d - 1);
  return n;
}

/* ---------- Máy đánh cờ ---------- */
const PST_P = [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0];
const CENTER = (s) => { const r = R(s), c = C(s); return 8 - (Math.abs(3.5 - r) + Math.abs(3.5 - c)) * 2.2; };
function evaluate(st) { // điểm theo góc nhìn của bên đang đi
  let sc = 0;
  for (let s = 0; s < 64; s++) {
    const pc = st.b[s];
    if (!pc) continue;
    const k = pc[1], w = pc[0] === W;
    let v = VAL[k];
    if (k === "P") v += w ? PST_P[s] : PST_P[(7 - R(s)) * 8 + C(s)];
    else if (k === "N" || k === "B") v += CENTER(s) * 2;
    else if (k === "Q") v += CENTER(s) * 0.5;
    sc += w ? v : -v;
  }
  return st.t === W ? sc : -sc;
}
function order(st, ms) {
  return ms.map((m) => {
    const tg = st.b[m.to];
    let s = (tg ? 10 * VAL[tg[1]] - VAL[st.b[m.from][1]] / 10 : 0) + (m.promo ? 800 : 0);
    return [s, m];
  }).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
}
function search(st, depth, alpha, beta, ply, ctx) {
  if (++ctx.nodes > ctx.limit) return evaluate(st);
  const ms = legal(st);
  if (!ms.length) return inCheck(st) ? -90000 + ply : 0;
  if (depth === 0) return evaluate(st);
  let best = -Infinity;
  for (const m of order(st, ms)) {
    const v = -search(make(st, m), depth - 1, -beta, -alpha, ply + 1, ctx);
    if (v > best) best = v;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}
// level: 1 dễ, 2 vừa, 3 khó. Trả về nước đi (hoặc null nếu hết nước)
function bestMove(st, level) {
  const ms = legal(st);
  if (!ms.length) return null;
  const depth = level === 1 ? 1 : level === 2 ? 2 : 3, noise = level === 1 ? 140 : level === 2 ? 25 : 0;
  const ctx = { nodes: 0, limit: level === 3 ? 90000 : 30000 };
  let best = null, bv = -Infinity;
  for (const m of order(st, ms)) {
    let v = -search(make(st, m), depth - 1, -Infinity, Infinity, 1, ctx);
    if (noise) v += (Math.random() - 0.5) * 2 * noise;
    if (v > bv) { bv = v; best = m; }
  }
  return best;
}

const api = { W, B, START_FEN, fromFEN, legal, make, inCheck, status, perft, bestMove, attacked, OPP, R, C };
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.CHESS = api;
})(typeof window !== "undefined" ? window : globalThis);
