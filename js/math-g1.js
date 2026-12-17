/* Toán lớp 1 – bám chương trình GDPT 2018 (Kết nối tri thức với cuộc sống) */
(function () {
const { rnd, pick, shuffle, fmt, f, choice, input, numChoice, near, names, rep, gcd } = MATH.u;

const call = (fs) => pick(fs)();
const two = () => shuffle(names).slice(0, 2);
const three = () => shuffle(names).slice(0, 3);
const SIGNS = [">", "<", "="];
const sgn = (a, b) => (a > b ? ">" : a < b ? "<" : "=");
const yesno = (text, ok, explain, extra) => choice(text, ok ? "Đúng" : "Sai", [ok ? "Sai" : "Đúng"], explain, extra);
const cmp = (l, lv, r, rv, ex, extra) =>
  choice(`Điền dấu >, <, = vào chỗ chấm: ${l} … ${r}`, sgn(lv, rv), SIGNS.filter((s) => s !== sgn(lv, rv)), ex, extra);
// Chia nhóm 5 cho dễ đếm
const grp = (e, n) => Array.from({ length: n }, (_, i) => e + (i % 5 === 4 && i < n - 1 ? " " : "")).join("");
const ph = (n, it) => `${n} ${it.cl} ${it.n}`;

const OBJ = [["🍎", "quả táo"], ["🐟", "con cá"], ["⭐", "ngôi sao"], ["🌸", "bông hoa"], ["🚗", "chiếc ô tô"],
  ["🎈", "quả bóng bay"], ["🐞", "con bọ rùa"], ["🍓", "quả dâu"], ["🐥", "con gà con"], ["🍊", "quả cam"]];

const ITEMS = [
  { cl: "cái", n: "kẹo", add: "được mẹ cho thêm", rem: "ăn mất", e: "🍬" },
  { cl: "viên", n: "bi", add: "được tặng thêm", rem: "cho bạn", e: "🔵" },
  { cl: "quả", n: "cam", add: "mua thêm", rem: "ăn mất", e: "🍊" },
  { cl: "bông", n: "hoa", add: "hái thêm", rem: "tặng cô giáo", e: "🌸" },
  { cl: "con", n: "cá", add: "câu thêm", rem: "thả đi", e: "🐟" },
  { cl: "quyển", n: "truyện", add: "mượn thêm", rem: "trả lại thư viện", e: "📘" },
  { cl: "quả", n: "bóng bay", add: "được tặng thêm", rem: "làm bay mất", e: "🎈" },
  { cl: "cái", n: "bánh", add: "mua thêm", rem: "ăn mất", e: "🍪" },
  { cl: "chiếc", n: "xe ô tô", add: "mua thêm", rem: "tặng bạn", e: "🚗" },
  { cl: "con", n: "gà", add: "mua thêm", rem: "bán đi", e: "🐔" },
  { cl: "quả", n: "táo", add: "hái thêm", rem: "ăn mất", e: "🍎" },
];

const W = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"];
const TW = ["", "mười", "hai mươi", "ba mươi", "bốn mươi", "năm mươi", "sáu mươi", "bảy mươi", "tám mươi", "chín mươi"];
const say = (n) => {
  if (n === 100) return "một trăm";
  const t = Math.floor(n / 10), u = n % 10;
  if (t === 0) return W[u];
  if (u === 0) return TW[t];
  return TW[t] + " " + (u === 5 ? "lăm" : u === 1 && t >= 2 ? "mốt" : W[u]);
};

const seqBlank = (s, step, len) => {
  const arr = Array.from({ length: len }, (_, i) => s + step * i);
  const k = rnd(0, len - 1);
  const shown = arr.map((v, i) => (i === k ? "…" : v)).join(", ");
  const how = step > 0 ? `Mỗi số hơn số đứng trước ${step}.` : `Mỗi số kém số đứng trước ${-step}.`;
  return input(`Điền số còn thiếu vào chỗ chấm:\n${shown}`, arr[k], `${how} Số cần tìm là ${arr[k]}.`);
};

const CLK = { 1: "🕐", 2: "🕑", 3: "🕒", 4: "🕓", 5: "🕔", 6: "🕕", 7: "🕖", 8: "🕗", 9: "🕘", 10: "🕙", 11: "🕚", 12: "🕛" };
const DAYS = ["thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy", "Chủ nhật"];

MATH.grades[1] = { topics: [
  /* ================= CƠ BẢN ================= */
  { id: "so-0-10", name: "Các số từ 0 đến 10", icon: "🔢", adv: false, desc: "Đếm, đọc, viết và so sánh các số", gen() {
    return call([
      () => {
        const n = rnd(1, 10), o = pick(OBJ);
        const ex = `Đếm từng hình: có ${n} ${o[1]}.`;
        return Math.random() < 0.6
          ? input(`Đếm xem có bao nhiêu ${o[1]}?`, n, ex, { visual: rep(o[0], n) })
          : numChoice(`Chọn số đúng: có bao nhiêu ${o[1]}?`, n, ex, { visual: rep(o[0], n) }, { min: 0, max: 10 });
      },
      () => {
        const o = pick(OBJ);
        return numChoice(`Trong rổ không có ${o[1]} nào. Số ${o[1]} trong rổ là mấy?`, 0, "Không có gì thì viết số 0.", {}, { min: 0, max: 10 });
      },
      () => { const a = rnd(0, 9); return numChoice(`Số liền sau của ${a} là số nào?`, a + 1, `${a} thêm 1 là ${a + 1}.`, {}, { min: 0, max: 10 }); },
      () => { const a = rnd(1, 10); return numChoice(`Số liền trước của ${a} là số nào?`, a - 1, `${a} bớt 1 là ${a - 1}.`, {}, { min: 0, max: 10 }); },
      () => {
        const [a, b] = shuffle([...Array(11).keys()]).slice(0, 2), big = Math.random() < 0.5;
        const r = big ? Math.max(a, b) : Math.min(a, b);
        return choice(`Trong hai số ${a} và ${b}, số nào ${big ? "lớn hơn" : "bé hơn"}?`, r, [a === r ? b : a], `${r} ${big ? "lớn hơn" : "bé hơn"} ${a === r ? b : a}.`);
      },
      () => {
        const a = rnd(0, 10), b = Math.random() < 0.2 ? a : rnd(0, 10);
        return cmp(a, a, b, b, `${a} ${sgn(a, b)} ${b}.`);
      },
      () => {
        const nums = shuffle([...Array(11).keys()]).slice(0, 3), big = Math.random() < 0.5;
        const r = big ? Math.max(...nums) : Math.min(...nums);
        return choice(`Số nào ${big ? "lớn nhất" : "bé nhất"} trong các số: ${nums.join(", ")}?`, r, nums.filter((x) => x !== r), `Số ${big ? "lớn nhất" : "bé nhất"} là ${r}.`);
      },
      () => {
        const n = rnd(0, 10), wr = shuffle(W.filter((_, i) => i !== n)).slice(0, 3);
        return choice(`Số ${n} đọc là gì?`, W[n], wr, `Số ${n} đọc là "${W[n]}".`);
      },
      () => { const n = rnd(0, 10); return numChoice(`Số "${W[n]}" viết là số nào?`, n, `"${W[n]}" viết là ${n}.`, {}, { min: 0, max: 10 }); },
      () => {
        const s = rnd(0, 6), up = Math.random() < 0.6;
        const arr = Array.from({ length: 5 }, (_, i) => (up ? s + i : s + 4 - i));
        const k = rnd(1, 3);
        return input(`Điền số còn thiếu:\n${arr.map((v, i) => (i === k ? "…" : v)).join(", ")}`, arr[k], `Các số đếm ${up ? "tăng dần" : "giảm dần"}, số còn thiếu là ${arr[k]}.`);
      },
      () => { const a = rnd(0, 8); return numChoice(`Số nào ở giữa ${a} và ${a + 2}?`, a + 1, `${a}, ${a + 1}, ${a + 2}: số ở giữa là ${a + 1}.`, {}, { min: 0, max: 10 }); },
      () => {
        const o = pick(OBJ);
        let a = rnd(1, 9), b = rnd(1, 9);
        while (a === b) b = rnd(1, 9);
        const r = a > b ? "Nhóm A" : "Nhóm B";
        return choice(`Nhóm nào có nhiều ${o[1]} hơn?\nNhóm A: ${rep(o[0], a)}\nNhóm B: ${rep(o[0], b)}`, r, [r === "Nhóm A" ? "Nhóm B" : "Nhóm A"], `Nhóm A có ${a}, nhóm B có ${b}. ${Math.max(a, b)} lớn hơn ${Math.min(a, b)}.`);
      },
    ]);
  } },

  { id: "lam-quen-hinh", name: "Làm quen với hình", icon: "🔺", adv: false, desc: "Hình vuông, tròn, tam giác, chữ nhật; khối lập phương, khối hộp chữ nhật", gen() {
    const SH = ["hình vuông", "hình tròn", "hình tam giác", "hình chữ nhật"];
    const EM = { "hình vuông": "🟦", "hình tròn": "🔴", "hình tam giác": "🔺" };
    return call([
      () => {
        const s = pick(["hình vuông", "hình tròn", "hình tam giác"]);
        return choice(pick(["Đây là hình gì?", "Hình dưới đây có tên là gì?"]), s, SH.filter((x) => x !== s), `Đó là ${s}.`, { visual: rep(EM[s], rnd(1, 3)) });
      },
      () => {
        const o = pick([
          { v: "🕒", t: "Mặt chiếc đồng hồ treo tường", a: "hình tròn" },
          { v: "📺", t: "Màn hình ti vi", a: "hình chữ nhật" },
          { v: "🍕", t: "Miếng bánh pizza", a: "hình tam giác" },
          { v: "🌕", t: "Mặt trăng tròn", a: "hình tròn" },
          { v: "🚪", t: "Cánh cửa ra vào", a: "hình chữ nhật" },
          { v: "🍪", t: "Chiếc bánh quy tròn", a: "hình tròn" },
          { v: "📖", t: "Trang sách đang mở", a: "hình chữ nhật" },
        ]);
        return choice(`${o.t} có dạng hình gì?`, o.a, SH.filter((x) => x !== o.a), `${o.t} có dạng ${o.a}.`, { visual: o.v });
      },
      () => {
        const o = pick([
          { v: "🎲", t: "Con xúc xắc", a: "khối lập phương" },
          { v: "🧊", t: "Viên đá vuông vức", a: "khối lập phương" },
          { v: "🧱", t: "Viên gạch xây nhà", a: "khối hộp chữ nhật" },
          { v: "📦", t: "Chiếc thùng các-tông dài", a: "khối hộp chữ nhật" },
        ]);
        return choice(`${o.t} giống khối gì?`, o.a, ["khối lập phương", "khối hộp chữ nhật"].filter((x) => x !== o.a), `${o.t} giống ${o.a}.`, { visual: o.v });
      },
      () => {
        const q = pick([["hình tam giác", 3], ["hình vuông", 4], ["hình chữ nhật", 4]]);
        return input(`${q[0][0].toUpperCase() + q[0].slice(1)} có mấy cạnh?`, q[1], `${q[0][0].toUpperCase() + q[0].slice(1)} có ${q[1]} cạnh.`, { unit: "cạnh" });
      },
      () => {
        const s = pick(["hình vuông", "hình tròn", "hình tam giác"]);
        const others = ["hình vuông", "hình tròn", "hình tam giác"].filter((x) => x !== s);
        const a = rnd(1, 6), b = rnd(0, 5), c = rnd(0, 5);
        const row = shuffle([...Array(a).fill(EM[s]), ...Array(b).fill(EM[others[0]]), ...Array(c).fill(EM[others[1]])]).join("");
        return input(`Có bao nhiêu ${s} ${EM[s]} trong hình dưới đây?`, a, `Đếm các ${EM[s]} ta được ${a} ${s}.`, { visual: row, unit: "hình" });
      },
      () => {
        const t = pick([
          ["Hình tam giác có 3 cạnh.", true], ["Hình vuông có 4 cạnh.", true], ["Hình tròn không có cạnh nào.", true],
          ["Con xúc xắc giống khối lập phương.", true], ["Hình tam giác có 4 cạnh.", false], ["Hình tròn có 3 cạnh.", false],
          ["Hình vuông có 3 cạnh.", false], ["Hình tam giác là hình tròn.", false],
        ]);
        return yesno(`Câu sau đúng hay sai?\n${t[0]}`, t[1], t[1] ? "Câu này đúng." : "Câu này sai.");
      },
    ]);
  } },

  { id: "cong-tru-10", name: "Cộng, trừ trong phạm vi 10", icon: "➕", adv: false, desc: "Phép cộng, phép trừ các số đến 10", gen() {
    return call([
      () => {
        const a = rnd(0, 9), b = rnd(0, 10 - a), e = pick(OBJ)[0];
        return input(`${a} + ${b} = ?`, a + b, `${a} cộng ${b} bằng ${a + b}.`, a && b ? { visual: `${rep(e, a)} ➕ ${rep(e, b)}` } : {});
      },
      () => {
        const a = rnd(1, 10), b = rnd(0, a), e = pick(OBJ)[0];
        return input(`${a} − ${b} = ?`, a - b, `${a} trừ ${b} bằng ${a - b}.`, b ? { visual: `${rep(e, a)} ➖ ${rep(e, b)}` } : {});
      },
      () => {
        const a = rnd(1, 9), b = rnd(1, 10 - a), c = a + b;
        return call([
          () => input(`${a} + … = ${c}`, b, `${a} + ${b} = ${c}.`),
          () => input(`… + ${b} = ${c}`, a, `${a} + ${b} = ${c}.`),
          () => input(`${c} − … = ${a}`, b, `${c} − ${b} = ${a}.`),
          () => input(`… − ${b} = ${a}`, c, `${c} − ${b} = ${a}.`),
        ]);
      },
      () => {
        const a = rnd(1, 9), b = rnd(0, 10 - a), c = Math.random() < 0.25 ? a + b : rnd(0, 10);
        return cmp(`${a} + ${b}`, a + b, c, c, `${a} + ${b} = ${a + b}; ${a + b} ${sgn(a + b, c)} ${c}.`);
      },
      () => {
        const a = rnd(1, 10), b = rnd(0, a), c = Math.random() < 0.25 ? a - b : rnd(0, 10);
        return cmp(`${a} − ${b}`, a - b, c, c, `${a} − ${b} = ${a - b}; ${a - b} ${sgn(a - b, c)} ${c}.`);
      },
      () => {
        const a = rnd(1, 9), b = rnd(1, 10 - a), c = a + b, ok = Math.random() < 0.5;
        const shown = ok ? c : c + pick([-2, -1, 1, 2]);
        return yesno(`Đúng hay sai?\n${a} + ${b} = ${shown}`, shown === c, `${a} + ${b} = ${c}.`);
      },
      () => {
        const it = pick(ITEMS), n = shuffle(names)[0], a = rnd(2, 8), b = rnd(1, 10 - a);
        return input(`${n} có ${ph(a, it)}, ${it.add} ${ph(b, it)}. Hỏi ${n} có tất cả mấy ${it.cl} ${it.n}?`, a + b, `${a} + ${b} = ${a + b}.`, { visual: `${rep(it.e, a)} ➕ ${rep(it.e, b)}`, unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), n = shuffle(names)[0], a = rnd(3, 10), b = rnd(1, a - 1);
        return input(`${n} có ${ph(a, it)}, ${it.rem} ${ph(b, it)}. Hỏi ${n} còn lại mấy ${it.cl} ${it.n}?`, a - b, `${a} − ${b} = ${a - b}.`, { visual: rep(it.e, a), unit: it.cl });
      },
      () => {
        const a = rnd(1, 8), b = rnd(1, 9 - a), c = a + b;
        return call([
          () => input(`Biết ${a} + ${b} = ${c}. Vậy ${c} − ${a} = ?`, b, `Từ ${a} + ${b} = ${c} ta có ${c} − ${a} = ${b}.`),
          () => input(`Biết ${a} + ${b} = ${c}. Vậy ${c} − ${b} = ?`, a, `Từ ${a} + ${b} = ${c} ta có ${c} − ${b} = ${a}.`),
        ]);
      },
      () => {
        if (Math.random() < 0.5) {
          const a = rnd(1, 6), b = rnd(1, 7 - a), c = rnd(1, 10 - a - b);
          return input(`${a} + ${b} + ${c} = ?`, a + b + c, `${a} + ${b} = ${a + b}; ${a + b} + ${c} = ${a + b + c}.`);
        }
        const a = rnd(4, 10), b = rnd(1, a - 2), c = rnd(1, a - b - 1);
        return input(`${a} − ${b} − ${c} = ?`, a - b - c, `${a} − ${b} = ${a - b}; ${a - b} − ${c} = ${a - b - c}.`);
      },
    ]);
  } },

  { id: "so-den-20", name: "Các số đến 20", icon: "🔟", adv: false, desc: "Đếm, đọc, viết, so sánh số đến 20; chục và đơn vị", gen() {
    return call([
      () => {
        const n = rnd(11, 20), o = pick(OBJ);
        return input(`Đếm xem có bao nhiêu ${o[1]}?`, n, `Có 1 chục và ${n - 10} nữa, tất cả ${n}.`, { visual: grp(o[0], n) });
      },
      () => { const n = rnd(11, 19); return input(`Số ${n} gồm 1 chục và mấy đơn vị?`, n - 10, `Số ${n} gồm 1 chục và ${n - 10} đơn vị.`, { unit: "đơn vị" }); },
      () => { const u = rnd(1, 9); return numChoice(`1 chục và ${u} đơn vị là số nào?`, 10 + u, `10 và ${u} là ${10 + u}.`, {}, { min: 10, max: 20 }); },
      () => { const a = rnd(10, 19); return numChoice(`Số liền sau của ${a} là số nào?`, a + 1, `${a} thêm 1 là ${a + 1}.`, {}, { min: 10, max: 20 }); },
      () => { const a = rnd(11, 20); return numChoice(`Số liền trước của ${a} là số nào?`, a - 1, `${a} bớt 1 là ${a - 1}.`, {}, { min: 9, max: 20 }); },
      () => {
        const a = rnd(10, 20), b = Math.random() < 0.15 ? a : rnd(10, 20);
        return cmp(a, a, b, b, `${a} ${sgn(a, b)} ${b}.`);
      },
      () => {
        const s = rnd(10, 16), up = Math.random() < 0.6, arr = Array.from({ length: 5 }, (_, i) => (up ? s + i : s + 4 - i));
        const k = rnd(1, 3);
        return input(`Điền số còn thiếu:\n${arr.map((v, i) => (i === k ? "…" : v)).join(", ")}`, arr[k], `Số còn thiếu là ${arr[k]}.`);
      },
      () => {
        const n = rnd(11, 20), wr = shuffle([...Array(11).keys()].map((i) => i + 10).filter((x) => x !== n)).slice(0, 3).map(say);
        return choice(`Số ${n} đọc là gì?`, say(n), wr, `Số ${n} đọc là "${say(n)}".`);
      },
      () => { const n = rnd(11, 20); return numChoice(`Số "${say(n)}" viết là số nào?`, n, `"${say(n)}" viết là ${n}.`, {}, { min: 10, max: 20 }); },
      () => {
        const nums = shuffle([...Array(11).keys()].map((i) => i + 10)).slice(0, 3), big = Math.random() < 0.5;
        const r = big ? Math.max(...nums) : Math.min(...nums);
        return choice(`Số nào ${big ? "lớn nhất" : "bé nhất"} trong các số: ${nums.join(", ")}?`, r, nums.filter((x) => x !== r), `Số ${big ? "lớn nhất" : "bé nhất"} là ${r}.`);
      },
      () => {
        const a = rnd(10, 17), k = rnd(2, 3);
        return call([
          () => input(`Từ số ${a}, đếm thêm ${k} số nữa ta được số nào?`, a + k, `${a} thêm ${k} là ${a + k}.`),
          () => input(`Từ số ${a + k}, đếm bớt ${k} số ta được số nào?`, a, `${a + k} bớt ${k} là ${a}.`),
        ]);
      },
      () => { const a = rnd(10, 18); return numChoice(`Số nào ở giữa ${a} và ${a + 2}?`, a + 1, `${a}, ${a + 1}, ${a + 2}: số ở giữa là ${a + 1}.`, {}, { min: 10, max: 20 }); },
    ]);
  } },

  { id: "cong-tru-20", name: "Cộng, trừ trong phạm vi 20", icon: "🧮", adv: false, desc: "Cộng, trừ có nhớ và không nhớ các số đến 20", gen() {
    const addC = () => { let a, b; do { a = rnd(2, 9); b = rnd(2, 9); } while (a + b < 11); return [a, b]; };
    const subC = () => { let m, b; do { m = rnd(11, 18); b = rnd(2, 9); } while (b <= m - 10); return [m, b]; };
    return call([
      () => { const n = rnd(1, 9); return call([() => input(`10 + ${n} = ?`, 10 + n, `10 + ${n} = ${10 + n}.`), () => input(`${10 + n} − ${n} = ?`, 10, `${10 + n} − ${n} = 10.`), () => input(`${10 + n} − 10 = ?`, n, `${10 + n} − 10 = ${n}.`)]); },
      () => {
        const a = rnd(11, 17), b = rnd(1, 19 - a);
        return call([() => input(`${a} + ${b} = ?`, a + b, `Cộng số đơn vị: ${a % 10} + ${b} = ${a % 10 + b}, nên ${a} + ${b} = ${a + b}.`), () => input(`${a + b} − ${b} = ?`, a, `${a + b} − ${b} = ${a}.`)]);
      },
      () => { const [a, b] = addC(), e = pick(OBJ)[0]; return input(`${a} + ${b} = ?`, a + b, `${a} + ${10 - a} = 10, rồi 10 + ${b - (10 - a)} = ${a + b}.`, { visual: grp(e, a) + " ➕ " + grp(e, b) }); },
      () => { const [m, b] = subC(); return input(`${m} − ${b} = ?`, m - b, `${m} − ${m - 10} = 10, rồi 10 − ${b - (m - 10)} = ${m - b}.`); },
      () => {
        const [a, b] = addC(), c = a + b;
        return call([
          () => input(`${a} + … = ${c}`, b, `${c} − ${a} = ${b}.`),
          () => input(`… + ${b} = ${c}`, a, `${c} − ${b} = ${a}.`),
        ]);
      },
      () => {
        const [m, b] = subC(), r = m - b;
        return call([
          () => input(`${m} − … = ${r}`, b, `${m} − ${r} = ${b}.`),
          () => input(`… − ${b} = ${r}`, m, `${r} + ${b} = ${m}.`),
        ]);
      },
      () => {
        const [a, b] = addC(), c = Math.random() < 0.2 ? a + b : rnd(10, 20);
        return cmp(`${a} + ${b}`, a + b, c, c, `${a} + ${b} = ${a + b}; ${a + b} ${sgn(a + b, c)} ${c}.`);
      },
      () => {
        const [m, b] = subC(), c = Math.random() < 0.2 ? m - b : rnd(3, 12);
        return cmp(`${m} − ${b}`, m - b, c, c, `${m} − ${b} = ${m - b}; ${m - b} ${sgn(m - b, c)} ${c}.`);
      },
      () => {
        const it = pick(ITEMS), n = shuffle(names)[0], [a, b] = addC();
        return input(`${n} có ${ph(a, it)}, ${it.add} ${ph(b, it)}. Hỏi ${n} có tất cả mấy ${it.cl} ${it.n}?`, a + b, `${a} + ${b} = ${a + b}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), n = shuffle(names)[0], [m, b] = subC();
        return input(`${n} có ${ph(m, it)}, ${it.rem} ${ph(b, it)}. Hỏi ${n} còn lại mấy ${it.cl} ${it.n}?`, m - b, `${m} − ${b} = ${m - b}.`, { unit: it.cl });
      },
      () => {
        const [a, b] = addC(), c = a + b, ok = Math.random() < 0.5, shown = ok ? c : c + pick([-2, -1, 1, 2]);
        return yesno(`Đúng hay sai?\n${a} + ${b} = ${shown}`, ok, `${a} + ${b} = ${c}.`);
      },
      () => {
        const [a, b] = addC(), k = 10 - a;
        return input(`Muốn tính ${a} + ${b}, ta tách ${b} = ${k} + ${b - k}.\n${a} + ${k} = 10. Vậy 10 + ${b - k} = ?`, a + b, `10 + ${b - k} = ${a + b}.`);
      },
      () => {
        const [a, b] = addC(), k = 10 - a;
        return input(`Muốn tính ${a} + ${b}, trước hết lấy ${a} + … = 10. Số cần điền là mấy?`, k, `${a} + ${k} = 10.`);
      },
      () => {
        const a = rnd(2, 9), b = rnd(2, 9), c = rnd(1, Math.min(9, a + b - 1));
        return input(`${a} + ${b} − ${c} = ?`, a + b - c, `${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}.`);
      },
    ]);
  } },

  { id: "so-den-100", name: "Các số đến 100", icon: "💯", adv: false, desc: "Chục và đơn vị, đọc số, so sánh, số liền trước – liền sau", gen() {
    return call([
      () => {
        let t, u; do { t = rnd(1, 9); u = rnd(1, 9); } while (t === u);
        const n = t * 10 + u, c = (x, y) => `${x} chục và ${y} đơn vị`;
        return choice(`Số ${n} gồm bao nhiêu chục và bao nhiêu đơn vị?`, c(t, u), [c(u, t), c(t, (u % 9) + 1), c((t % 9) + 1, u)], `Số ${n} có chữ số hàng chục là ${t}, hàng đơn vị là ${u}.`);
      },
      () => {
        let t, u; do { t = rnd(1, 9); u = rnd(0, 9); } while (t === u);
        const n = t * 10 + u;
        return choice(`${t} chục và ${u} đơn vị là số nào?`, n, [u * 10 + t, n + 1, n - 1, n + 10].filter((x) => x !== n && x >= 10 && x <= 99).slice(0, 3), `${t} chục là ${t * 10}, thêm ${u} là ${n}.`);
      },
      () => {
        const n = rnd(10, 99), h = Math.random() < 0.5;
        return input(`Số ${n} có chữ số ${h ? "hàng chục" : "hàng đơn vị"} là mấy?`, h ? Math.floor(n / 10) : n % 10, `Số ${n}: ${Math.floor(n / 10)} chục, ${n % 10} đơn vị.`);
      },
      () => { const a = rnd(20, 98); return numChoice(`Số liền sau của ${a} là số nào?`, a + 1, `${a} thêm 1 là ${a + 1}.`, {}, { min: 10, max: 100 }); },
      () => { const a = rnd(21, 99); return numChoice(`Số liền trước của ${a} là số nào?`, a - 1, `${a} bớt 1 là ${a - 1}.`, {}, { min: 10, max: 99 }); },
      () => {
        const a = rnd(10, 99);
        let b;
        const r = Math.random();
        if (r < 0.3) b = Math.floor(a / 10) * 10 + rnd(0, 9);
        else if (r < 0.5 && a % 10 !== Math.floor(a / 10)) b = (a % 10) * 10 + Math.floor(a / 10);
        else b = rnd(10, 99);
        if (b < 10) b = a;
        return cmp(a, a, b, b, `So sánh chục trước, rồi đến đơn vị: ${a} ${sgn(a, b)} ${b}.`);
      },
      () => {
        const nums = shuffle([...Array(90).keys()].map((i) => i + 10)).slice(0, 4), big = Math.random() < 0.5;
        const r = big ? Math.max(...nums) : Math.min(...nums);
        return choice(`Số nào ${big ? "lớn nhất" : "bé nhất"} trong các số: ${nums.join(", ")}?`, r, nums.filter((x) => x !== r), `Số ${big ? "lớn nhất" : "bé nhất"} là ${r}.`);
      },
      () => {
        const t = rnd(1, 9);
        return call([
          () => numChoice(`${t} chục là số nào?`, t * 10, `${t} chục là ${t * 10}.`, {}, { min: 10, max: 100, step: 10 }),
          () => input(`Số ${t * 10} gồm mấy chục?`, t, `Số ${t * 10} gồm ${t} chục.`, { unit: "chục" }),
        ]);
      },
      () => {
        const st = pick([10, 10, 1]), s = st === 10 ? rnd(1, 6) * 10 : rnd(10, 94), arr = Array.from({ length: 4 }, (_, i) => s + st * i);
        const k = rnd(1, 2);
        return input(`Điền số còn thiếu:\n${arr.map((v, i) => (i === k ? "…" : v)).join(", ")}`, arr[k], `Mỗi số hơn số đứng trước ${st}. Số còn thiếu là ${arr[k]}.`);
      },
      () => {
        let t, u; do { t = rnd(2, 9); u = pick([2, 3, 5, 6, 7, 8, 9]); } while (t === u);
        const n = t * 10 + u, us = [2, 3, 5, 6, 7, 8, 9].filter((x) => x !== u), ts = [2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== t && x !== u);
        const wr = [say(u * 10 + t), say(t * 10 + pick(us)), say(pick(ts) * 10 + u)];
        return choice(`Số ${n} đọc là gì?`, say(n), wr, `Số ${n} đọc là "${say(n)}".`);
      },
      () => {
        let t, u; do { t = rnd(2, 9); u = pick([2, 3, 5, 6, 7, 8, 9]); } while (t === u);
        const n = t * 10 + u;
        return choice(`Số "${say(n)}" viết là số nào?`, n, [u * 10 + t, n + 1, n - 1, n + 10].filter((x) => x <= 99 && x >= 10 && x !== n).slice(0, 3), `"${say(n)}" viết là ${n}.`);
      },
      () => {
        const q = pick([
          ["Số bé nhất có hai chữ số là số nào?", 10, "Chữ số hàng chục bé nhất có thể là 1, chữ số hàng đơn vị bé nhất là 0."],
          ["Số lớn nhất có hai chữ số là số nào?", 99, "Chữ số lớn nhất là 9, nên cả hàng chục và hàng đơn vị đều là chữ số 9."],
          ["Số lớn nhất có một chữ số là số nào?", 9, "Các số có một chữ số bắt đầu từ 0, số cuối cùng trước số có hai chữ số là số lớn nhất."],
          ["Số 100 là số liền sau của số nào?", 99, "Số liền trước là số bớt đi 1."],
          ["Số liền sau của 99 là số nào?", 100, "Số liền sau là số thêm 1."],
        ]);
        return numChoice(q[0], q[1], `${q[2]} Đáp án là ${q[1]}.`, {}, { min: 0, max: 100 });
      },
    ]);
  } },

  { id: "cong-tru-100", name: "Cộng, trừ không nhớ trong phạm vi 100", icon: "📏", adv: false, desc: "Cộng, trừ các số có hai chữ số (không nhớ)", gen() {
    const noCarryAdd = () => { const a = rnd(11, 89), b = rnd(1, 98); const au = a % 10, bu = b % 10; if (au + bu > 9 || a + b > 99) return noCarryAdd(); return [a, b]; };
    const noBorrow = () => { const a = rnd(21, 99), b = rnd(1, a - 1); if (a % 10 < b % 10) return noBorrow(); return [a, b]; };
    return call([
      () => { const a = rnd(1, 9), b = rnd(0, 10 - a); return call([() => input(`${a * 10} + ${b * 10} = ?`, (a + b) * 10, `${a} chục + ${b} chục = ${a + b} chục, tức là ${(a + b) * 10}.`), () => input(`${(a + b) * 10} − ${b * 10} = ?`, a * 10, `${a + b} chục − ${b} chục = ${a} chục, tức là ${a * 10}.`)]); },
      () => { const t = rnd(1, 9), u = rnd(0, 8), a = t * 10 + u, b = rnd(1, 9 - u); return input(`${a} + ${b} = ?`, a + b, `Cộng hàng đơn vị: ${u} + ${b} = ${u + b}. Giữ nguyên hàng chục: ${a + b}.`); },
      () => { const t = rnd(1, 9), u = rnd(1, 9), a = t * 10 + u, b = rnd(1, u); return input(`${a} − ${b} = ?`, a - b, `Trừ hàng đơn vị: ${u} − ${b} = ${u - b}. Giữ nguyên hàng chục: ${a - b}.`); },
      () => { const [a, b] = noCarryAdd(); return input(`${a} + ${b} = ?`, a + b, `Cộng đơn vị: ${a % 10} + ${b % 10} = ${a % 10 + b % 10}; cộng chục: ${Math.floor(a / 10)} + ${Math.floor(b / 10)} = ${Math.floor(a / 10) + Math.floor(b / 10)} chục. Kết quả ${a + b}.`); },
      () => { const [a, b] = noBorrow(); return input(`${a} − ${b} = ?`, a - b, `Trừ đơn vị: ${a % 10} − ${b % 10} = ${a % 10 - b % 10}; trừ chục: ${Math.floor(a / 10)} − ${Math.floor(b / 10)} = ${Math.floor(a / 10) - Math.floor(b / 10)} chục. Kết quả ${a - b}.`); },
      () => {
        const [a, b] = noCarryAdd(), c = a + b;
        return call([() => input(`… + ${b} = ${c}`, a, `${c} − ${b} = ${a}.`), () => input(`${a} + … = ${c}`, b, `${c} − ${a} = ${b}.`)]);
      },
      () => {
        const [a, b] = noBorrow(), r = a - b;
        return call([() => input(`${a} − … = ${r}`, b, `${a} − ${r} = ${b}.`), () => input(`… − ${b} = ${r}`, a, `${r} + ${b} = ${a}.`)]);
      },
      () => {
        const [a, b] = noCarryAdd(), c = Math.random() < 0.25 ? a + b : rnd(20, 99);
        return cmp(`${a} + ${b}`, a + b, c, c, `${a} + ${b} = ${a + b}; ${a + b} ${sgn(a + b, c)} ${c}.`);
      },
      () => {
        const it = pick(ITEMS), n = shuffle(names)[0], [a, b] = noCarryAdd();
        return input(`${n} có ${ph(a, it)}, ${it.add} ${ph(b, it)}. Hỏi ${n} có tất cả mấy ${it.cl} ${it.n}?`, a + b, `${a} + ${b} = ${a + b}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), n = shuffle(names)[0], [a, b] = noBorrow();
        return input(`${n} có ${ph(a, it)}, ${it.rem} ${ph(b, it)}. Hỏi ${n} còn lại mấy ${it.cl} ${it.n}?`, a - b, `${a} − ${b} = ${a - b}.`, { unit: it.cl });
      },
      () => {
        const [a, b] = noCarryAdd(), ok = Math.random() < 0.5, shown = ok ? a + b : a + b + pick([-10, -1, 1, 10]);
        return yesno(`Đúng hay sai?\n${a} + ${b} = ${shown}`, ok, `${a} + ${b} = ${a + b}.`);
      },
      () => {
        const a = rnd(1, 4), b = rnd(1, 4), c = rnd(1, 10 - a - b);
        return input(`${a * 10} + ${b * 10} + ${c * 10} = ?`, (a + b + c) * 10, `${a} chục + ${b} chục + ${c} chục = ${a + b + c} chục.`);
      },
    ]);
  } },

  { id: "do-do-dai", name: "Đo độ dài (xăng-ti-mét)", icon: "📐", adv: false, desc: "Đơn vị cm, so sánh dài – ngắn, đo bằng thước", gen() {
    const OB = ["cái bút chì", "quyển vở", "cái thước", "sợi dây", "chiếc đũa", "cái bàn chải", "cái lược", "chiếc lá"];
    const three2 = () => { const o = shuffle(OB).slice(0, 3), l = shuffle([...Array(28).keys()].map((i) => i + 3)).slice(0, 3); return [o, l]; };
    return call([
      () => { const n = rnd(2, 12); return input("Mỗi ô 🟦 dài 1 cm. Dải ô xanh dưới đây dài bao nhiêu cm?", n, `Có ${n} ô, mỗi ô 1 cm nên dài ${n} cm.`, { visual: rep("🟦", n), unit: "cm" }); },
      () => {
        const s = rnd(0, 7), n = rnd(3, 12), e = s + n;
        return input(`Đặt một cái bút chì cạnh thước: đầu trái ở vạch ${s}, đầu phải ở vạch ${e}. Bút chì dài bao nhiêu cm?`, n, `${e} − ${s} = ${n}. Bút chì dài ${n} cm.`, { unit: "cm" });
      },
      () => {
        const [o, l] = three2(), big = Math.random() < 0.5, k = big ? Math.max(l[0], l[1]) : Math.min(l[0], l[1]);
        const win = l[0] === k ? 0 : 1, lose = 1 - win;
        return choice(`${o[0][0].toUpperCase() + o[0].slice(1)} dài ${l[0]} cm, ${o[1]} dài ${l[1]} cm. Vật nào ${big ? "dài hơn" : "ngắn hơn"}?`, o[win], [o[lose]], `${k} cm ${big ? "lớn hơn" : "bé hơn"}, nên ${o[win]} ${big ? "dài hơn" : "ngắn hơn"}.`);
      },
      () => {
        const [o, l] = three2(), big = Math.random() < 0.5, k = big ? Math.max(...l) : Math.min(...l), i = l.indexOf(k);
        return choice(`${o.map((x, j) => `${x} dài ${l[j]} cm`).join(", ").replace(/^./, (c) => c.toUpperCase())}. Vật nào ${big ? "dài nhất" : "ngắn nhất"}?`, o[i], o.filter((_, j) => j !== i), `${k} cm là số ${big ? "lớn nhất" : "bé nhất"}, đó là ${o[i]}.`);
      },
      () => {
        const [o, l] = three2(), a = Math.max(l[0], l[1]), b = Math.min(l[0], l[1]);
        return input(`Sợi dây xanh dài ${a} cm, sợi dây đỏ dài ${b} cm. Sợi dây xanh dài hơn sợi dây đỏ bao nhiêu cm?`, a - b, `${a} − ${b} = ${a - b}.`, { unit: "cm" });
      },
      () => {
        const a = rnd(2, 12), b = rnd(2, 12);
        return input(`Nối hai đoạn dây dài ${a} cm và ${b} cm thành một đoạn. Đoạn dây mới dài bao nhiêu cm?`, a + b, `${a} + ${b} = ${a + b}.`, { unit: "cm" });
      },
      () => {
        const a = rnd(10, 20), b = rnd(1, a - 1);
        return input(`Một cuộn len dài ${a} cm, đã cắt đi ${b} cm. Đoạn len còn lại dài bao nhiêu cm?`, a - b, `${a} − ${b} = ${a - b}.`, { unit: "cm" });
      },
      () => {
        const q = pick([["Cái bút chì dài khoảng 15", "cm"], ["Cây thước kẻ dài khoảng 20", "cm"], ["Quyển sách dài khoảng 25", "cm"], ["Cái lược dài khoảng 12", "cm"]]);
        return choice(`${q[0]} … Điền đơn vị thích hợp:`, "cm", ["kg", "lít", "giờ"], "cm (xăng-ti-mét) là đơn vị đo độ dài.");
      },
      () => {
        const a = rnd(3, 20), b = Math.random() < 0.2 ? a : rnd(3, 20);
        return cmp(`${a} cm`, a, `${b} cm`, b, `${a} ${sgn(a, b)} ${b}.`);
      },
      () => {
        let a = rnd(2, 9), b = rnd(2, 9);
        while (a === b) b = rnd(2, 9);
        const r = a > b ? "Thanh A" : "Thanh B";
        return choice(`Mỗi ô dài 1 cm. Thanh nào dài hơn?\nThanh A: ${rep("🟥", a)}\nThanh B: ${rep("🟦", b)}`, r, [r === "Thanh A" ? "Thanh B" : "Thanh A"], `Thanh A dài ${a} cm, thanh B dài ${b} cm.`);
      },
    ]);
  } },

  { id: "xem-gio", name: "Xem giờ đúng và ngày trong tuần", icon: "🕒", adv: false, desc: "Đọc giờ đúng trên đồng hồ, các ngày trong tuần", gen() {
    return call([
      () => {
        const h = rnd(1, 12);
        return choice("Đồng hồ chỉ mấy giờ?", `${h} giờ`, near(h, 3, { min: 1, max: 12 }).map((x) => `${x} giờ`), `Kim dài chỉ số 12, kim ngắn chỉ số ${h}: đó là ${h} giờ.`, { visual: CLK[h] });
      },
      () => { const h = rnd(1, 12); return input(`Kim ngắn chỉ số ${h}, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?`, h, `Kim dài chỉ số 12 là giờ đúng: ${h} giờ.`, { unit: "giờ", visual: CLK[h] }); },
      () => { const h = rnd(1, 12); return input(`Đồng hồ chỉ ${h} giờ. Kim dài chỉ số mấy?`, 12, "Giờ đúng thì kim dài chỉ số 12.", { visual: CLK[h] }); },
      () => { const h = rnd(1, 12); return input(`Đồng hồ chỉ ${h} giờ đúng. Kim ngắn chỉ số mấy?`, h, `Kim ngắn chỉ số ${h}.`, { visual: CLK[h] }); },
      () => {
        const h = rnd(1, 9), k = rnd(1, 3);
        return call([
          () => input(`Bây giờ là ${h} giờ. Sau ${k} giờ nữa là mấy giờ?`, h + k, `${h} + ${k} = ${h + k}. Đó là ${h + k} giờ.`, { unit: "giờ", visual: CLK[h] }),
          () => input(`Bây giờ là ${h + k} giờ. Cách đây ${k} giờ là mấy giờ?`, h, `${h + k} − ${k} = ${h}. Đó là ${h} giờ.`, { unit: "giờ", visual: CLK[h + k] }),
        ]);
      },
      () => {
        const ev = pick([["thức dậy", rnd(5, 7)], ["vào lớp học", 7], ["ăn cơm trưa", 11], ["đi ngủ", rnd(8, 9)], ["đi học về", rnd(4, 5)], ["ăn cơm tối", rnd(6, 7)]]);
        return input(`Bạn Mai ${ev[0]} lúc ${ev[1]} giờ. Lúc đó kim ngắn của đồng hồ chỉ số mấy?`, ev[1], `Kim ngắn chỉ số ${ev[1]}.`, { visual: CLK[ev[1]] });
      },
      () => {
        const a = rnd(1, 11), b = rnd(a + 1, 12), early = Math.random() < 0.5;
        const r = early ? a : b;
        return choice(`Trong cùng một buổi, ${a} giờ và ${b} giờ, lúc nào ${early ? "sớm hơn" : "muộn hơn"}?`, `${r} giờ`, [`${r === a ? b : a} giờ`], `${early ? "Số bé hơn" : "Số lớn hơn"} là ${r} giờ.`);
      },
      () => {
        const i = rnd(0, 5), up = Math.random() < 0.5;
        return up
          ? choice(`Hôm nay là ${DAYS[i]}. Ngày mai là thứ mấy?`, DAYS[i + 1], shuffle(DAYS.filter((_, j) => j !== i + 1 && j !== i)).slice(0, 3), `Ngày mai là ${DAYS[i + 1]}.`)
          : choice(`Hôm nay là ${DAYS[i + 1]}. Hôm qua là thứ mấy?`, DAYS[i], shuffle(DAYS.filter((_, j) => j !== i && j !== i + 1)).slice(0, 3), `Hôm qua là ${DAYS[i]}.`);
      },
      () => {
        const i = rnd(0, 6), nx = DAYS[(i + 1) % 7];
        return choice(`Sau ${DAYS[i]} là ngày nào?`, nx, shuffle(DAYS.filter((d) => d !== nx && d !== DAYS[i])).slice(0, 3), `Sau ${DAYS[i]} là ${nx}.`);
      },
      () => {
        const q = pick([
          ["Một tuần lễ có mấy ngày?", 7, "Đếm: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật."], ["Từ thứ Hai đến Chủ nhật có tất cả mấy ngày?", 7, "Đếm: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật."], ["Từ thứ Hai đến thứ Sáu có tất cả mấy ngày?", 5, "Đếm: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu."],
          ["Cuối tuần có hai ngày nghỉ là thứ Bảy và Chủ nhật. Hai ngày đó là mấy ngày?", 2, "Đếm: thứ Bảy, Chủ nhật."],
        ]);
        return numChoice(q[0], q[1], `${q[2]} Có ${q[1]} ngày.`, {}, { min: 1, max: 9 });
      },
      () => {
        const i = rnd(1, 6);
        return choice(`Ngày mai là ${DAYS[i]}. Hôm nay là thứ mấy?`, DAYS[i - 1], shuffle(DAYS.filter((_, j) => j !== i - 1 && j !== i)).slice(0, 3), `Hôm nay là ${DAYS[i - 1]} thì ngày mai là ${DAYS[i]}.`);
      },
    ]);
  } },

  { id: "bai-toan-co-loi-van", name: "Bài toán có lời văn", icon: "📖", adv: false, desc: "Thêm, bớt, nhiều hơn, ít hơn", gen() {
    const nm = () => shuffle(names).slice(0, 2);
    const lim = () => (Math.random() < 0.7 ? 20 : 10);
    return call([
      () => {
        const it = pick(ITEMS), [n] = nm(), t = lim(), a = rnd(2, t - 2), b = rnd(1, t - a);
        return input(`${n} có ${ph(a, it)}, ${it.add} ${ph(b, it)}. Hỏi ${n} có tất cả mấy ${it.cl} ${it.n}?`, a + b, `Thêm là phép cộng: ${a} + ${b} = ${a + b}.`, { visual: grp(it.e, a) + " ➕ " + grp(it.e, b), unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), [n] = nm(), a = rnd(4, lim()), b = rnd(1, a - 1);
        return input(`${n} có ${ph(a, it)}, ${it.rem} ${ph(b, it)}. Hỏi ${n} còn lại mấy ${it.cl} ${it.n}?`, a - b, `Bớt đi là phép trừ: ${a} − ${b} = ${a - b}.`, { visual: grp(it.e, a), unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), [x, y] = nm(), a = rnd(2, 12), b = rnd(1, 20 - a > 7 ? 7 : 20 - a);
        return input(`${x} có ${ph(a, it)}. ${y} có nhiều hơn ${x} ${ph(b, it)}. Hỏi ${y} có mấy ${it.cl} ${it.n}?`, a + b, `Nhiều hơn thì cộng: ${a} + ${b} = ${a + b}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), [x, y] = nm(), a = rnd(4, 18), b = rnd(1, Math.min(7, a - 1));
        return input(`${x} có ${ph(a, it)}. ${y} có ít hơn ${x} ${ph(b, it)}. Hỏi ${y} có mấy ${it.cl} ${it.n}?`, a - b, `Ít hơn thì trừ: ${a} − ${b} = ${a - b}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), [x, y] = nm(), a = rnd(3, 18);
        let b = rnd(2, 18);
        while (b === a) b = rnd(2, 18);
        const big = Math.max(a, b), small = Math.min(a, b), who = a > b ? x : y, other = a > b ? y : x;
        return call([
          () => input(`${x} có ${ph(a, it)}, ${y} có ${ph(b, it)}. Hỏi ${who} nhiều hơn ${other} mấy ${it.cl} ${it.n}?`, big - small, `${big} − ${small} = ${big - small}.`, { unit: it.cl }),
          () => choice(`${x} có ${ph(a, it)}, ${y} có ${ph(b, it)}. Ai có nhiều ${it.n} hơn?`, who, [other], `${big} lớn hơn ${small}, nên ${who} có nhiều hơn.`),
        ]);
      },
      () => {
        const it = pick(ITEMS), [n] = nm(), a = rnd(3, 12), b = rnd(1, 20 - a > 8 ? 8 : 20 - a);
        const op = (x, o, y) => `${x} ${o} ${y} = ${o === "+" ? x + y : x - y}`;
        const right = op(a, "+", b);
        const wr = [op(a + b, "−", b), `${a} + ${b} = ${a + b + 1}`, `${a + b} + ${b} = ${a + 2 * b}`];
        return choice(`${n} có ${ph(a, it)}, ${it.add} ${ph(b, it)}. Phép tính nào cho biết số ${it.n} ${n} có tất cả?`, right, wr, `Thêm vào là cộng: ${right}.`);
      },
      () => {
        const it = pick(ITEMS), [n] = nm(), a = rnd(5, 18), b = rnd(1, a - 1);
        const right = `${a} − ${b} = ${a - b}`;
        return choice(`${n} có ${ph(a, it)}, ${it.rem} ${ph(b, it)}. Phép tính nào cho biết số ${it.n} còn lại?`, right, [`${a} + ${b} = ${a + b}`, `${a} − ${b} = ${a - b + 1}`, `${a} + ${b} = ${a + b - 1}`].filter((x) => x !== right), `Bớt đi là trừ: ${right}.`);
      },
      () => {
        const [x, y] = nm(), a = rnd(5, 15), b = rnd(3, 15);
        return call([
          () => input(`Lớp học có ${a} bạn nữ và ${b} bạn nam. Hỏi lớp học có tất cả mấy bạn?`, a + b, `${a} + ${b} = ${a + b}.`, { unit: "bạn" }),
          () => input(`Trong ${a + b} bạn đang chơi, có ${a} bạn nữ, còn lại là bạn nam. Hỏi có mấy bạn nam?`, b, `${a + b} − ${a} = ${b}.`, { unit: "bạn" }),
        ]);
      },
      () => {
        const it = pick(ITEMS), [n] = nm(), a = rnd(2, 9), b = rnd(1, 9), t = a + b;
        return input(`${n} có một số ${it.n}, ${it.add} ${ph(b, it)} thì có tất cả ${ph(t, it)}. Hỏi lúc đầu ${n} có mấy ${it.cl} ${it.n}?`, a, `Lúc đầu có: ${t} − ${b} = ${a}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), [n] = nm(), a = rnd(2, 9), b = rnd(1, 9), t = a + b;
        return input(`${n} có ${ph(t, it)}. ${n} ${it.rem} một số ${it.n} thì còn ${ph(a, it)}. Hỏi ${n} đã ${it.rem} mấy ${it.cl} ${it.n}?`, b, `${t} − ${a} = ${b}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS);
        const p = rnd(1, 5) * 10, q = rnd(1, 4) * 10;
        return input(`Rổ thứ nhất có ${ph(p, it)}, rổ thứ hai có ${ph(q, it)}. Hỏi cả hai rổ có tất cả mấy ${it.cl} ${it.n}?`, p + q, `${p / 10} chục + ${q / 10} chục = ${(p + q) / 10} chục, tức là ${p + q}.`, { unit: it.cl });
      },
    ]);
  } },

  /* ================= NÂNG CAO ================= */
  { id: "nc-quy-luat", name: "Tìm quy luật dãy số, dãy hình", icon: "🧩", adv: true, desc: "Tìm số hoặc hình tiếp theo trong dãy", gen() {
    return call([
      () => {
        const st = pick([1, 2, 3, 4, 5, 10]), len = rnd(5, 6), up = Math.random() < 0.6, span = st * (len - 1);
        const s = up ? rnd(0, 100 - span) : rnd(span, 100);
        return seqBlank(s, up ? st : -st, len);
      },
      () => {
        const st = pick([1, 2, 3, 5]), up = Math.random() < 0.6, len = 5, span = st * len;
        const s = up ? rnd(0, 100 - span) : rnd(span, 100), step = up ? st : -st;
        const arr = Array.from({ length: len }, (_, i) => s + step * i);
        return input(`Tìm số tiếp theo của dãy:\n${arr.join(", ")}, …`, s + step * len, `Mỗi số ${up ? "tăng" : "giảm"} ${st}. Số tiếp theo là ${s + step * len}.`);
      },
      () => {
        const pool = shuffle(["🍎", "🍌", "🍇", "🍓", "🍊", "🌸", "🐟", "⭐"]);
        const pat = pick([[0, 1], [0, 0, 1], [0, 1, 2], [0, 1, 1]]).map((i) => pool[i]);
        const used = [...new Set(pat)], k = pat.length * 2 + rnd(0, pat.length - 1), next = pat[k % pat.length];
        const shown = Array.from({ length: k }, (_, i) => pat[i % pat.length]).join("");
        return choice("Hình nào điền vào dấu ❓ cho đúng quy luật?", next, [...used.filter((x) => x !== next), pool[5]].filter((x, i, a) => a.indexOf(x) === i && x !== next), "Các hình lặp lại theo từng nhóm, hình tiếp theo là " + next + ".", { visual: shown + "❓" });
      },
      () => {
        const [p, q] = pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), s = rnd(1, 10);
        const arr = [s]; for (let i = 0; i < 5; i++) arr.push(arr[i] + (i % 2 === 0 ? p : q));
        const nxt = arr[5] + (5 % 2 === 0 ? p : q);
        return input(`Quy luật: cộng ${p} rồi cộng ${q}, cứ thế lặp lại.\nTìm số tiếp theo: ${arr.join(", ")}, …`, nxt, `Số cuối ${arr[5]} cộng ${5 % 2 === 0 ? p : q} được ${nxt}.`);
      },
      () => {
        const len = pick([2, 3]), d = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, len), k = len * 2 + rnd(0, len - 1);
        const arr = Array.from({ length: k + 1 }, (_, i) => d[i % len]);
        return input(`Các số lặp lại theo một quy luật. Điền số còn thiếu:\n${arr.slice(0, k).join(", ")}, …`, arr[k], `Dãy lặp lại nhóm ${d.join(", ")}. Số tiếp theo là ${arr[k]}.`);
      },
    ]);
  } },

  { id: "nc-so-bi-che", name: "Tìm số bị che", icon: "❓", adv: true, desc: "Tìm số còn thiếu trong phép tính", gen() {
    const E2 = [["🍎", "🍌"], ["🐱", "🐶"], ["⭐", "🌙"], ["🚗", "🚲"]];
    return call([
      () => { const b = rnd(1, 9), c = rnd(b + 1, 20); return input(`□ + ${b} = ${c}`, c - b,       `Lấy kết quả ${c} trừ đi số đã biết ${b}: ${c} − ${b} = ${c - b}.`); },
            () => { const a = rnd(1, 12), c = rnd(a + 1, 20); return input(`${a} + □ = ${c}`, c - a, `Lấy kết quả ${c} trừ đi số đã biết ${a}: ${c} − ${a} = ${c - a}.`); },
            () => { const b = rnd(1, 9), c = rnd(1, 20 - b); return input(`□ − ${b} = ${c}`, b + c, `Lấy kết quả ${c} cộng với số đã bớt đi ${b}: ${c} + ${b} = ${b + c}.`); },
            () => { const a = rnd(5, 20), c = rnd(1, a - 1); return input(`${a} − □ = ${c}`, a - c, `Lấy số ban đầu ${a} trừ đi kết quả ${c}: ${a} − ${c} = ${a - c}.`); },
      () => { const h = rnd(1, 10); return input(`□ + □ = ${2 * h}\n(hai ô □ chứa cùng một số)`, h, `${h} + ${h} = ${2 * h}.`); },
      () => {
        const a = rnd(1, 8), b = rnd(1, 8), c = rnd(1, a + b - 1), v = a + b - c;
        return call([
          () => input(`□ + ${c} = ${a} + ${b}`, v, `${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${v}.`),
          () => input(`${a} + ${b} = □ + ${c}`, v, `${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${v}.`),
        ]);
      },
      () => { const a = rnd(5, 12), b = rnd(1, 4), c = rnd(1, a - b - 1), v = a - b - c; return input(`${a} − ${b} − □ = ${v}`, c, `${a} − ${b} = ${a - b}; ${a - b} − ${c} = ${v}. Số cần tìm là ${c}.`); },
      () => { const a = rnd(1, 6), b = rnd(1, 6), c = rnd(1, 6); return input(`□ + ${b} + ${c} = ${a + b + c}`, a, `${a + b + c} − ${b} − ${c} = ${a}.`); },
      () => {
        const [A, B] = pick(E2), x = rnd(1, 9), y = rnd(1, 9);
        return input(`${A} + ${A} = ${2 * x}\n${A} + ${B} = ${x + y}\nHỏi ${B} bằng mấy?`, y, `Hai số giống nhau cộng lại được ${2 * x}, mà ${x} + ${x} = ${2 * x} nên ${A} = ${x}. Vậy ${B} = ${x + y} − ${x} = ${y}.`);
      },
      () => {
        const a = rnd(2, 9), b = rnd(1, 20 - a), c = a + b;
        return numChoice(`Số nào điền vào ô trống: ${a} + □ = ${c}?`, b, `${c} − ${a} = ${b}.`, {}, { min: 0, max: 20 });
      },
    ]);
  } },

  { id: "nc-dien-dau-tinh-nhanh", name: "Điền dấu và tính nhanh", icon: "⚡", adv: true, desc: "Điền dấu + hoặc −, tính nhanh dãy phép tính", gen() {
    const ap = (x, o, y) => (o === "+" ? x + y : x - y);
    const lab = (o) => `${o[0]} rồi ${o[1]}`;
    const COMBOS = [["+", "+"], ["+", "−"], ["−", "+"], ["−", "−"]];
    return call([
      () => {
        const a = rnd(2, 15), b = rnd(1, Math.min(9, a)), o = Math.random() < 0.5 ? "+" : "−";
        return choice(`Chọn dấu + hoặc − cho đúng:\n${a} ○ ${b} = ${ap(a, o, b)}`, o, [o === "+" ? "−" : "+"], `${a} ${o} ${b} = ${ap(a, o, b)}.`);
      },
      () => {
        for (;;) {
          const a = rnd(2, 15), b = rnd(1, 9), c = rnd(1, 9), ops = pick(COMBOS), r = ap(ap(a, ops[0], b), ops[1], c);
          if (r < 0 || r > 20 || ap(a, ops[0], b) < 0) continue;
          if (COMBOS.filter((o) => ap(ap(a, o[0], b), o[1], c) === r).length !== 1) continue;
          return choice(`Chọn hai dấu (dấu thứ nhất rồi dấu thứ hai) cho phép tính đúng:\n${a} ○ ${b} ○ ${c} = ${r}`, lab(ops), COMBOS.filter((o) => o !== ops).map(lab), `${a} ${ops[0]} ${b} = ${ap(a, ops[0], b)}; ${ap(a, ops[0], b)} ${ops[1]} ${c} = ${r}.`);
        }
      },
      () => {
        const a = rnd(1, 9), b = rnd(1, 9), c = rnd(2, 15), d = rnd(1, Math.min(9, c));
        const l = a + b, r = c - d;
        return cmp(`${a} + ${b}`, l, `${c} − ${d}`, r, `${a} + ${b} = ${l}; ${c} − ${d} = ${r}; ${l} ${sgn(l, r)} ${r}.`);
      },
      () => {
        const p = rnd(1, 9), t = rnd(1, 10), parts = shuffle([p, 10 - p, t]);
        return input(`Tính nhanh: ${parts.join(" + ")}`, 10 + t, `${p} + ${10 - p} = 10, rồi 10 + ${t} = ${10 + t}.`);
      },
      () => {
        const a = rnd(2, 12), b = rnd(1, Math.min(8, a));
        return Math.random() < 0.5
          ? input(`Tính nhanh: ${a} + ${b} − ${b}`, a, `Cộng ${b} rồi trừ ${b} thì được số ban đầu: ${a}.`)
          : input(`Tính nhanh: ${a} − ${b} + ${b}`, a, `Trừ ${b} rồi cộng ${b} thì được số ban đầu: ${a}.`);
      },
      () => {
        let cur = rnd(3, 12);
        const parts = [String(cur)], steps = [];
        for (let i = 0; i < rnd(3, 4); i++) {
          let o = Math.random() < 0.5 ? "+" : "−";
          if (o === "+" && cur > 18) o = "−";
          if (o === "−" && cur < 2) o = "+";
          const v = o === "+" ? rnd(1, Math.min(9, 20 - cur)) : rnd(1, Math.min(9, cur));
          const nx = ap(cur, o, v);
          steps.push(`${cur} ${o} ${v} = ${nx}`);
          parts.push(`${o} ${v}`); cur = nx;
        }
        return input(`Tính: ${parts.join(" ")}`, cur, steps.join("; ") + ".");
      },
    ]);
  } },

  { id: "nc-lon-be-xep-thu-tu", name: "Lớn nhất, bé nhất, xếp thứ tự", icon: "📊", adv: true, desc: "Tìm số lớn nhất, bé nhất, xếp các số theo thứ tự", gen() {
    const pool = (n) => shuffle([...Array(99).keys()].map((i) => i + 1)).slice(0, n);
    return call([
      () => {
        const nums = pool(4), big = Math.random() < 0.5, r = big ? Math.max(...nums) : Math.min(...nums);
        return choice(`Số nào ${big ? "lớn nhất" : "bé nhất"} trong các số: ${nums.join(", ")}?`, r, nums.filter((x) => x !== r), `So sánh các số, số ${big ? "lớn nhất" : "bé nhất"} là ${r}.`);
      },
      () => {
        const nums = pool(3), asc = Math.random() < 0.5, s = [...nums].sort((a, b) => (asc ? a - b : b - a)).join(", ");
        const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map((p) => p.map((i) => nums[i]).join(", ")).filter((x) => x !== s);
        return choice(`Xếp các số ${nums.join(", ")} theo thứ tự từ ${asc ? "bé đến lớn" : "lớn đến bé"}:`, s, shuffle(perms).slice(0, 3), `Thứ tự đúng: ${s}.`);
      },
      () => {
        const nums = pool(4), k = rnd(2, 3), s = [...nums].sort((a, b) => a - b);
        return input(`Xếp các số ${nums.join(", ")} từ bé đến lớn. Số đứng thứ ${k} là số nào?`, s[k - 1], `Từ bé đến lớn: ${s.join(", ")}. Số thứ ${k} là ${s[k - 1]}.`);
      },
      () => {
        let a = rnd(1, 9), b = rnd(1, 9);
        while (a === b) b = rnd(1, 9);
        const big = Math.random() < 0.5, hi = Math.max(a, b), lo = Math.min(a, b);
        return input(`Dùng hai chữ số ${a} và ${b} để viết số có hai chữ số ${big ? "lớn nhất" : "bé nhất"}. Số đó là số nào?`, big ? hi * 10 + lo : lo * 10 + hi, `Chữ số hàng chục ${big ? "lớn" : "bé"} nhất là ${big ? hi : lo}, nên số cần tìm là ${big ? hi * 10 + lo : lo * 10 + hi}.`);
      },
      () => {
        const a = rnd(1, 9);
        return input(`Dùng hai chữ số 0 và ${a} để viết số có hai chữ số lớn nhất. Số đó là số nào?`, a * 10, `Chữ số 0 không đứng đầu, nên số lớn nhất là ${a * 10}.`);
      },
      () => {
        const a = rnd(1, 30), b = rnd(a + 2, 40);
        return input(`Có bao nhiêu số lớn hơn ${a} và bé hơn ${b}?`, b - a - 1, `Các số từ ${a + 1} đến ${b - 1}: có ${b - a - 1} số.`, { unit: "số" });
      },
      () => {
        const ex = [], vals = [];
        while (ex.length < 3) {
          const a = rnd(1, 9), b = rnd(1, 9), add = Math.random() < 0.6, v = add ? a + b : Math.max(a, b) - Math.min(a, b);
          if (vals.includes(v)) continue;
          vals.push(v); ex.push(add ? `${a} + ${b}` : `${Math.max(a, b)} − ${Math.min(a, b)}`);
        }
        const big = Math.random() < 0.5, t = big ? Math.max(...vals) : Math.min(...vals), i = vals.indexOf(t);
        return choice(`Phép tính nào có kết quả ${big ? "lớn nhất" : "bé nhất"}?`, ex[i], ex.filter((_, j) => j !== i), `Kết quả: ${ex.map((e, j) => `${e} = ${vals[j]}`).join("; ")}.`);
      },
      () => {
        const t = rnd(1, 9), big = Math.random() < 0.5;
        return input(`Số có hai chữ số, hàng chục là ${t}, ${big ? "lớn nhất" : "bé nhất"} là số nào?`, t * 10 + (big ? 9 : 0), `Chữ số hàng đơn vị ${big ? "lớn nhất là 9" : "bé nhất là 0"}, nên số đó là ${t * 10 + (big ? 9 : 0)}.`);
      },
    ]);
  } },

  { id: "nc-hon-kem-hai-buoc", name: "Bài toán hơn kém hai bước", icon: "🧠", adv: true, desc: "Bài toán có lời văn cần hai phép tính", gen() {
    const nm = () => shuffle(names);
    return call([
      () => {
        const it = pick(ITEMS), [x, y] = nm(), a = rnd(3, 10), b = rnd(1, 8);
        return input(`${x} có ${ph(a, it)}. ${y} có nhiều hơn ${x} ${ph(b, it)}. Hỏi cả hai bạn có tất cả mấy ${it.cl} ${it.n}?`, a + a + b, `${y} có ${a} + ${b} = ${a + b}. Cả hai bạn có ${a} + ${a + b} = ${2 * a + b}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), [x, y] = nm(), a = rnd(4, 12), b = rnd(1, a - 1);
        return input(`${x} có ${ph(a, it)}. ${y} có ít hơn ${x} ${ph(b, it)}. Hỏi cả hai bạn có tất cả mấy ${it.cl} ${it.n}?`, a + a - b, `${y} có ${a} − ${b} = ${a - b}. Cả hai bạn có ${a} + ${a - b} = ${2 * a - b}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), [x, y, z] = nm(), a = rnd(3, 10), b = rnd(1, 8), c = rnd(1, a + b - 1);
        return input(`${x} có ${ph(a, it)}. ${y} có nhiều hơn ${x} ${ph(b, it)}. ${z} có ít hơn ${y} ${ph(c, it)}. Hỏi ${z} có mấy ${it.cl} ${it.n}?`, a + b - c, `${y} có ${a} + ${b} = ${a + b}. ${z} có ${a + b} − ${c} = ${a + b - c}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), [x] = nm(), a = rnd(3, 10), b = rnd(2, 8), c = rnd(1, a + b - 1);
        return input(`${x} có ${ph(a, it)}, ${it.add} ${ph(b, it)}, rồi ${it.rem} ${ph(c, it)}. Hỏi ${x} còn mấy ${it.cl} ${it.n}?`, a + b - c, `${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), a = rnd(2, 8), b = rnd(2, 8), c = rnd(1, a + b - 1);
        return input(`Trong hộp có ${ph(a, it)} màu đỏ và ${ph(b, it)} màu xanh. Lấy ra ${ph(c, it)}. Hỏi trong hộp còn mấy ${it.cl} ${it.n}?`, a + b - c, `${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), [x, y] = nm(), a = rnd(2, 8), d = rnd(1, 8);
        return input(`${x} có ${ph(a, it)}, ${y} có ${ph(a + d, it)}. Hỏi ${x} cần thêm mấy ${it.cl} ${it.n} để bằng ${y}?`, d, `${a + d} − ${a} = ${d}.`, { unit: it.cl });
      },
      () => {
        const it = pick(ITEMS), a = rnd(2, 6), b = rnd(2, 6), c = rnd(2, 6);
        return input(`Có ba rổ ${it.n}: rổ thứ nhất có ${a} ${it.cl}, rổ thứ hai có ${b} ${it.cl}, rổ thứ ba có ${c} ${it.cl}. Hỏi có tất cả mấy ${it.cl} ${it.n}?`, a + b + c, `${a} + ${b} + ${c} = ${a + b + c}.`, { unit: it.cl });
      },
      () => {
        const a = rnd(2, 6), d = rnd(1, 5), t = 2 * a + d;
        return input(`Có tất cả ${t} quả, gồm cam và táo. Có ${a} quả cam, còn lại là táo. Hỏi số táo nhiều hơn số cam mấy quả?`, d, `Số táo là ${t} − ${a} = ${t - a}. Táo nhiều hơn cam ${t - a} − ${a} = ${d} quả.`, { unit: "quả" });
      },
    ]);
  } },

  { id: "nc-vi-tri-thu-tu", name: "Vị trí và thứ tự", icon: "🚶", adv: true, desc: "Đứng thứ mấy, đứng trước – sau, giữa hai bạn", gen() {
    return call([
      () => {
        const n = rnd(5, 9), p = rnd(2, n - 1), sp = pick(["🐰", "🐱", "🐶", "🐸"]);
        const row = Array.from({ length: n }, (_, i) => (i + 1 === p ? sp : "🐥")).join("");
        return call([
          () => input(`Các con vật xếp thành hàng. Con ${sp} đứng thứ mấy tính từ trái sang phải?`, p, `Đếm từ trái sang phải được thứ ${p}.`, { visual: row }),
          () => input(`Các con vật xếp thành hàng. Con ${sp} đứng thứ mấy tính từ phải sang trái?`, n - p + 1, `Có ${n} con, đếm từ phải sang trái được thứ ${n - p + 1}.`, { visual: row }),
        ]);
      },
      () => {
        const [x] = shuffle(names), a = rnd(2, 8), b = rnd(2, 8);
        return input(`${x} đứng thứ ${a} tính từ đầu hàng và đứng thứ ${b} tính từ cuối hàng. Hỏi hàng có tất cả mấy bạn?`, a + b - 1, `${a} + ${b} = ${a + b}, nhưng ${x} được đếm 2 lần nên bớt 1: ${a + b - 1} bạn.`, { unit: "bạn" });
      },
      () => {
        const [x] = shuffle(names), n = rnd(6, 12), k = rnd(2, n - 1);
        return input(`Hàng có ${n} bạn. ${x} đứng thứ ${k} tính từ đầu hàng. Hỏi ${x} đứng thứ mấy tính từ cuối hàng?`, n - k + 1, `Trước ${x} có ${k - 1} bạn, sau ${x} có ${n - k} bạn. Từ cuối hàng ${x} là thứ ${n - k + 1}.`);
      },
      () => {
        const [x] = shuffle(names), n = rnd(6, 12), k = rnd(2, n - 1);
        return Math.random() < 0.5
          ? input(`Hàng có ${n} bạn. ${x} đứng thứ ${k} tính từ đầu hàng. Có mấy bạn đứng trước ${x}?`, k - 1, `${k} − 1 = ${k - 1} bạn.`, { unit: "bạn" })
          : input(`Hàng có ${n} bạn. ${x} đứng thứ ${k} tính từ đầu hàng. Có mấy bạn đứng sau ${x}?`, n - k, `${n} − ${k} = ${n - k} bạn.`, { unit: "bạn" });
      },
      () => {
        const [x, y] = shuffle(names), a = rnd(1, 8), b = rnd(a + 2, 12);
        return input(`${x} đứng thứ ${a}, ${y} đứng thứ ${b} trong cùng một hàng (tính từ đầu hàng). Hỏi giữa ${x} và ${y} có mấy bạn?`, b - a - 1, `Các vị trí từ ${a + 1} đến ${b - 1}: có ${b - a - 1} bạn.`, { unit: "bạn" });
      },
      () => {
        const [x, y] = shuffle(names), a = rnd(2, 9), after = Math.random() < 0.5;
        return input(`${x} đứng thứ ${a} từ đầu hàng. ${y} đứng ngay ${after ? "sau" : "trước"} ${x}. Hỏi ${y} đứng thứ mấy từ đầu hàng?`, after ? a + 1 : a - 1, `${after ? "Ngay sau" : "Ngay trước"} thì ${after ? "thêm" : "bớt"} 1: thứ ${after ? a + 1 : a - 1}.`);
      },
      () => {
        const [x, y, z] = three(), who = rnd(1, 3), order = [x, y, z];
        return choice(`${x} chạy về đích trước ${y}, ${y} về đích trước ${z}. Ai về đích ${["thứ nhất", "thứ hai", "thứ ba"][who - 1]}?`, order[who - 1], order.filter((_, i) => i !== who - 1), `Thứ tự về đích: ${x}, ${y}, ${z}.`);
      },
      () => {
        const n = rnd(5, 9), k = rnd(2, n - 1);
        return input(`Toà nhà có ${n} tầng. Mai ở tầng ${k}. Hỏi từ tầng ${k} lên tầng trên cùng, Mai phải lên thêm mấy tầng?`, n - k, `${n} − ${k} = ${n - k} tầng.`, { unit: "tầng" });
      },
    ]);
  } },
] };
})();
