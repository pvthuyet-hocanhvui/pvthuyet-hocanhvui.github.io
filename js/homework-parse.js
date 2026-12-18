/* Bài của cô: chuyển văn bản (gõ, dán, đọc từ PDF/Word/ảnh hoặc do AI viết) thành câu hỏi.
   Mỗi câu: { q, choices: [], a: chỉ số đáp án đúng (-1 nếu chưa rõ), answer, alts, explain } */
(function () {
const clean = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim();
const LETTERS = "ABCDEF";
const letterIdx = (c) => LETTERS.indexOf(String(c).toUpperCase());

const Q_START = /^(?:(?:câu|bài|question|q)\s*(\d{1,3})\s*[.):：]?|(\d{1,3})\s*(?:[.)](?=\s|[^\d\s])|[:：](?!\s*\d)))\s*(.*)$/i;
const CH_START = /^\(?([A-Fa-f])\s*[.):]\s*(.+)$/;
const ANS_LINE = /^(?:đáp\s*án(?:\s*đúng)?|dap\s*an|đ\/a|answer|ans|key)\s*[:=\-–]?\s*(.+)$/i;
const ANS_HEAD = /^(?:bảng\s*)?(?:đáp\s*án|dap\s*an|answers?|key)\s*[:：]?\s*$/i;
const EXP_LINE = /^(?:giải\s*thích|lời\s*giải|hướng\s*dẫn|giải|explanation|explain)\s*[:\-–]\s*(.*)$/i;
const KEY_PAIR = /(\d{1,3})\s*[.\-:)=]?\s*([A-Fa-f])(?![A-Za-zÀ-ỹ])/g;

// "A. x  B. y  C. z" trên một dòng -> { head, choices } (cần ít nhất A và B liên tiếp)
function splitInline(line) {
  const re = /(?:^|\s)\(?([A-Da-d])[.)]\s+/g, hits = [];
  let m;
  while ((m = re.exec(line))) hits.push({ l: m[1].toUpperCase(), at: m.index, end: re.lastIndex });
  const seq = [];
  for (const h of hits) if (h.l === LETTERS[seq.length]) seq.push(h);
  if (seq.length < 2 || seq[0].l !== "A") return null;
  const choices = seq.map((h, i) => clean(line.slice(h.end, i + 1 < seq.length ? seq[i + 1].at : undefined)));
  return { head: clean(line.slice(0, seq[0].at)), choices };
}

// Tính biểu thức + - * / và ngoặc bằng bộ phân tích riêng (không dùng eval/Function); lỗi trả về NaN
function calc(expr) {
  const toks = expr.match(/\d+(?:\.\d+)?|\.\d+|[+\-*/()]/g) || [];
  if (toks.join("") !== expr.replace(/\s+/g, "")) return NaN;
  let i = 0;
  const fail = () => { throw new Error("bad"); };
  const factor = () => {
    const t = toks[i++];
    if (t === "-") return -factor();
    if (t === "+") return factor();
    if (t === "(") { const v = sum(); if (toks[i++] !== ")") fail(); return v; }
    if (t === undefined || /^[*/)]$/.test(t)) fail();
    return parseFloat(t);
  };
  const prod = () => { let v = factor(); while (toks[i] === "*" || toks[i] === "/") v = toks[i++] === "*" ? v * factor() : v / factor(); return v; };
  const sum = () => { let v = prod(); while (toks[i] === "+" || toks[i] === "-") v = toks[i++] === "+" ? v + prod() : v - prod(); return v; };
  try { const v = sum(); return i === toks.length ? v : NaN; } catch (err) { return NaN; }
}

// Phép tính "12 + 5 = ?" -> { q, answer } nếu tính được chính xác
function arith(line) {
  const src = line.replace(/^(?:\d{1,3}\s*[.)]|[a-e]\s*[.)]|[-•*]|bài\s*\d+\s*[:.]?|câu\s*\d+\s*[:.]?)\s+/i, "").replace(/^tính\s*:?\s*/i, "").trim();
  const m = /^([\d\s+\-−–×x*÷:/().,]+?)\s*=\s*(?:[?…_.□]*|\[\s*\]|\(\s*\))\s*$/.exec(src);
  if (!m || !/\d\s*[+\-−–×x*÷:/]\s*[\d(]/.test(m[1])) return null;
  let e = m[1].trim();
  const comma = /\d,\d/.test(e);
  if (/\d\.\d{3}(?!\d)/.test(e)) e = e.replace(/(\d)\.(?=\d{3}(?!\d))/g, "$1");
  e = e.replace(/,/g, ".").replace(/[×x]/g, "*").replace(/[÷:]/g, "/").replace(/[−–]/g, "-");
  if (!/^[\d+\-*/().\s]+$/.test(e) || /\d\s+\d/.test(e)) return null;
  const v = calc(e);
  if (!isFinite(v) || Math.abs(v) > 1e12) return null;
  const r = Math.round(v * 1e6) / 1e6;
  if (Math.abs(v - r) > 1e-9) return null; // không chia hết thì bỏ qua để người dùng tự nhập
  let ans = String(r);
  if (comma) ans = ans.replace(".", ",");
  return { q: `Tính: ${m[1].trim()} = ?`, answer: ans };
}

function finish(b, key) {
  const q = { q: clean(b.q.join(" ")), choices: b.choices.map(clean).filter(Boolean), a: -1, answer: "", alts: [], explain: clean(b.exp.join(" ")) };
  let ans = clean(b.ans);
  if (!ans && key && b.n != null && key[b.n] != null) ans = key[b.n];
  const L = /^\(?([A-Fa-f])\)?(?:[.)\s]|$)/.exec(ans);
  if (q.choices.length >= 2) {
    if (L && letterIdx(L[1]) < q.choices.length) q.a = letterIdx(L[1]);
    else if (ans) {
      const i = q.choices.findIndex((c) => clean(c).toLowerCase() === ans.toLowerCase());
      if (i >= 0) q.a = i;
    }
  } else {
    q.choices = [];
    const tf = ans.toLowerCase().replace(/[.!]+$/, "");
    if (!b.choices.length && (tf === "đúng" || tf === "sai")) { q.choices = ["Đúng", "Sai"]; q.a = tf === "đúng" ? 0 : 1; }
    else q.answer = ans.replace(/[.]+$/, "");
  }
  return q;
}

function parseJson(text) {
  let data;
  try { data = JSON.parse(text); } catch (e) { return null; }
  const list = Array.isArray(data) ? data : data && (data.questions || data.items || data.cau_hoi);
  if (!Array.isArray(list)) return null;
  return list.map((it) => {
    const choices = (it.choices || it.options || it.answers || []).map(clean).filter(Boolean);
    const q = { q: clean(it.q || it.question || it.text || ""), choices, a: -1, answer: "", alts: [], explain: clean(it.explain || it.explanation || "") };
    const raw = it.a != null ? it.a : it.correct != null ? it.correct : it.answer;
    if (choices.length >= 2) {
      if (typeof raw === "number" && raw >= 0 && raw < choices.length) q.a = raw;
      else if (typeof raw === "string") {
        const L = /^\(?([A-Fa-f])\)?(?:[.)\s]|$)/.exec(raw.trim());
        const i = choices.findIndex((c) => c.toLowerCase() === clean(raw).toLowerCase());
        q.a = i >= 0 ? i : L && letterIdx(L[1]) < choices.length ? letterIdx(L[1]) : -1;
      }
    } else { q.choices = []; q.answer = clean(raw == null ? "" : raw); }
    if (Array.isArray(it.alts)) q.alts = it.alts.map(clean).filter(Boolean);
    return q;
  }).filter((q) => q.q);
}

function parseText(input) {
  let text = String(input || "").replace(/\r/g, "").replace(/\u00a0/g, " ").replace(/```[a-z]*/gi, "").trim();
  if (!text) return [];
  if (/^[[{]/.test(text)) { const j = parseJson(text); if (j) return j; }
  const lines = text.split("\n").map((l) => l.replace(/^[\s•▪●■◦·*]+(?=\S)/, "").trim());

  // Bảng đáp án ở cuối đề: "ĐÁP ÁN" rồi 1. A / 2. B..., hoặc "Đáp án: 1-A 2-C 3-B"
  const key = {}, body = [];
  let inKey = false;
  for (const l of lines) {
    if (ANS_HEAD.test(l)) { inKey = true; continue; }
    if (inKey) {
      const row = /^(\d{1,3})\s*[.\-:)=]\s*(.+)$/.exec(l);
      if (row) { key[+row[1]] = clean(row[2]); continue; }
      const pairs = [...l.matchAll(KEY_PAIR)];
      if (pairs.length >= 2) { pairs.forEach((p) => { key[+p[1]] = p[2].toUpperCase(); }); continue; }
      if (!l) continue;
      inKey = false;
    }
    const am = ANS_LINE.exec(l);
    if (am) {
      const pairs = [...am[1].matchAll(KEY_PAIR)];
      if (pairs.length >= 2) { pairs.forEach((p) => { key[+p[1]] = p[2].toUpperCase(); }); continue; }
    }
    body.push(l);
  }

  const blocks = [];
  let cur = null, last = "q"; // last: phần đang được nối tiếp (q, choice, exp)
  const open = (n, rest) => { cur = { n, q: [], choices: [], ans: "", exp: [] }; blocks.push(cur); last = "q"; addQ(rest); };
  const addQ = (rest) => {
    if (!rest) return;
    const inl = splitInline(rest);
    if (inl) { if (inl.head) cur.q.push(inl.head); cur.choices.push(...inl.choices); last = "choice"; }
    else cur.q.push(rest);
  };
  for (const l of body) {
    if (!l) continue;
    const qm = Q_START.exec(l);
    if (qm) { open(+(qm[1] || qm[2]), qm[3]); continue; }
    if (!cur) { open(null, l); continue; }
    const am = ANS_LINE.exec(l), em = EXP_LINE.exec(l), cm = CH_START.exec(l);
    if (!am && !em && !cm && !cur.choices.length && !cur.ans) {
      const ar = arith(l);
      if (ar) { blocks.push({ item: { q: ar.q, choices: [], a: -1, answer: ar.answer, alts: [], explain: "" } }); cur = null; last = "q"; continue; }
    }
    if (am) { cur.ans = am[1]; last = "ans"; continue; }
    if (em) { cur.exp.push(em[1]); last = "exp"; continue; }
    const inl = splitInline(l);
    if (inl) { if (inl.head) cur.q.push(inl.head); cur.choices.push(...inl.choices); last = "choice"; continue; }
    if (cm && letterIdx(cm[1]) === cur.choices.length) { cur.choices.push(cm[2]); last = "choice"; continue; }
    if (last === "choice" && cur.choices.length) cur.choices[cur.choices.length - 1] += " " + l;
    else if (last === "exp") cur.exp.push(l);
    else if (last === "ans") cur.ans += " " + l;
    else cur.q.push(l);
  }

  const items = [];
  for (const b of blocks) {
    if (b.item) { items.push(b.item); continue; }
    if (!b.choices.length && !b.ans && !(b.n != null && key[b.n])) {
      const a = arith(clean(b.q.join(" ")));
      if (a) { items.push({ q: a.q, choices: [], a: -1, answer: a.answer, alts: [], explain: "" }); continue; }
      const t = clean(b.q.join(" "));
      if (b.n == null || (!/[?=]/.test(t) && t.split(" ").length <= 3)) continue; // tiêu đề hoặc dòng lẻ, không phải câu hỏi
    }
    const q = finish(b, key);
    if (q.q) items.push(q);
  }
  // Đề chỉ gồm các phép tính không đánh số
  if (!items.length) for (const l of body) { const a = arith(l); if (a) items.push({ q: a.q, choices: [], a: -1, answer: a.answer, alts: [], explain: "" }); }
  return items;
}

// Trả về chuỗi lỗi nếu câu chưa dùng được, hoặc "" nếu ổn
function problem(it) {
  if (!clean(it.q)) return "Thiếu nội dung câu hỏi";
  if (it.choices && it.choices.length) {
    const c = it.choices.map(clean).filter(Boolean);
    if (c.length < 2) return "Cần ít nhất 2 lựa chọn";
    if (!(it.a >= 0 && it.a < it.choices.length) || !clean(it.choices[it.a])) return "Chưa chọn đáp án đúng";
    return "";
  }
  return clean(it.answer) ? "" : "Thiếu đáp án";
}

// Gọn câu hỏi trước khi lưu (bỏ lựa chọn trống, tính lại vị trí đáp án đúng)
function tidy(it) {
  const q = { q: clean(it.q), explain: clean(it.explain) };
  if (it.choices && it.choices.length) {
    const right = it.choices[it.a];
    q.choices = it.choices.map(clean).filter(Boolean);
    q.a = Math.max(0, q.choices.indexOf(clean(right)));
  } else {
    q.answer = clean(it.answer);
    const alts = (it.alts || []).map(clean).filter(Boolean);
    if (alts.length) q.alts = alts;
  }
  if (!q.explain) delete q.explain;
  return q;
}

const api = { parseText, problem, tidy, arith, splitInline };
(typeof EN !== "undefined" ? EN : globalThis.EN || (globalThis.EN = {})).hw = api;
})();
