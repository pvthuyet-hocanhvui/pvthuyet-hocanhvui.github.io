/* Toán lớp 2 – bám chương trình GDPT 2018 (Kết nối tri thức với cuộc sống) */
(function () {
const { rnd, pick, shuffle, fmt, f, choice, input, numChoice, near, names, rep, gcd } = MATH.u;

const cmpS = (a, b) => (a > b ? ">" : a < b ? "<" : "=");
const cmpQ = (l, lv, r, rv) =>
  choice(`Điền dấu >, <, = vào chỗ chấm:\n${l} ... ${r}`, cmpS(lv, rv), [">", "<", "="], `${fmt(lv)} ${cmpS(lv, rv)} ${fmt(rv)}`);
const nc = (text, ans, ex, extra) => numChoice(text, ans, ex, extra, { min: 0 });
const two = () => shuffle(names).slice(0, 2);
const OBJ = [["quả cam", "🍊"], ["quả táo", "🍎"], ["viên bi", "🔵"], ["bông hoa", "🌸"], ["cái kẹo", "🍬"],
  ["quyển truyện", "📖"], ["quả trứng", "🥚"], ["cái bánh", "🧁"], ["chiếc bút chì", "✏️"], ["con tem", "🏷️"]];
const CONT = [["đĩa", "quả cam"], ["hộp", "cái bút"], ["túi", "cái kẹo"], ["lọ", "bông hoa"], ["chuồng", "con thỏ"],
  ["giỏ", "quả trứng"], ["bàn", "cái ghế"]];
const vis = (e, n) => (n <= 20 ? { visual: rep(e, n) } : {});
const topic = (id, name, icon, adv, desc, forms) => ({ id, name, icon, adv, desc, gen() { return pick(forms)(); } });

/* ---------- Cộng, trừ qua 10 ---------- */
const carryAdd10 = () => { let a, b; do { a = rnd(2, 9); b = rnd(2, 9); } while (a + b < 11); return [a, b]; };
const borrowSub10 = () => { const t = rnd(11, 18), b = rnd(t - 9, 9); return [t, b, t - b]; };

/* ---------- Đọc số có ba chữ số ---------- */
const DG = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
const readN = (n) => {
  const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10;
  let s = DG[h] + " trăm";
  if (t === 0 && o === 0) return s;
  if (t === 0) return s + " lẻ " + DG[o];
  s += t === 1 ? " mười" : " " + DG[t] + " mươi";
  if (o === 0) return s;
  if (o === 1 && t >= 2) return s + " mốt";
  if (o === 5) return s + " lăm";
  return s + " " + DG[o];
};

/* ---------- Thứ, ngày ---------- */
const DAYS = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"];
const dayChoice = (text, idx, ex) => {
  const ans = DAYS[idx];
  return choice(text, ans, shuffle(DAYS.filter((d) => d !== ans)).slice(0, 3), ex);
};
const CLOCKS = ["🕛", "🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗", "🕘", "🕙", "🕚"];

/* ---------- Biểu thức (nâng cao) ---------- */
const exprs = [
  () => { const a = rnd(10, 50), b = rnd(5, 40), c = rnd(1, Math.min(a + b, 50)); return [`(${a} + ${b}) − ${c}`, a + b - c]; },
  () => { const b = rnd(3, 20), c = rnd(3, 20), a = rnd(b + c, Math.min(100, b + c + 40)); return [`${a} − (${b} + ${c})`, a - b - c]; },
  () => { const a = rnd(20, 70), b = rnd(2, a - 1), c = rnd(2, 30); return [`(${a} − ${b}) + ${c}`, a - b + c]; },
  () => { const b = rnd(10, 40), c = rnd(2, b - 1), a = rnd(5, 40); return [`${a} + (${b} − ${c})`, a + b - c]; },
  () => { const t = rnd(2, 5), k = rnd(2, 9), c = rnd(2, 30); return [`${t} × ${k} + ${c}`, t * k + c]; },
  () => { const t = rnd(2, 5), k = rnd(2, 8), a = rnd(t * k, 60); return [`${a} − ${t} × ${k}`, a - t * k]; },
  () => { const t = rnd(2, 5), q = rnd(2, 10), c = rnd(2, 30); return [`${t * q} : ${t} + ${c}`, q + c]; },
  () => { const t = pick([2, 5]), q = rnd(3, 10), n = t * q, a = rnd(1, n - 1); return [`(${a} + ${n - a}) : ${t}`, q]; },
  () => { const t = rnd(2, 5), a = rnd(1, 9), b = rnd(1, 9); return [`${t} × (${a} + ${b})`, t * (a + b)]; },
];

/* ================================================================= */
MATH.grades[2] = { topics: [

/* ---------- CƠ BẢN ---------- */
topic("so-den-100", "Các số đến 100", "🔢", false, "Số liền trước, liền sau, chục – đơn vị, tia số, so sánh", [
  () => { const n = rnd(0, 99); return input(`Số liền sau của ${n} là số nào?`, n + 1, `${n} + 1 = ${n + 1}`); },
  () => { const n = rnd(1, 100); return input(`Số liền trước của ${n} là số nào?`, n - 1, `${n} − 1 = ${n - 1}`); },
  () => { const n = rnd(1, 98); return input(`Số nào nằm giữa ${n} và ${n + 2}?`, n + 1, `${n}, ${n + 1}, ${n + 2}`); },
  () => { const n = rnd(11, 99); return input(`Chữ số hàng chục của số ${n} là mấy?`, Math.floor(n / 10), `${n} gồm ${Math.floor(n / 10)} chục và ${n % 10} đơn vị.`); },
  () => { const n = rnd(11, 99); return input(`Chữ số hàng đơn vị của số ${n} là mấy?`, n % 10, `${n} gồm ${Math.floor(n / 10)} chục và ${n % 10} đơn vị.`); },
  () => { const a = rnd(1, 9), b = rnd(0, 9); return input(`Số gồm ${a} chục và ${b} đơn vị là số nào?`, a * 10 + b, `${a} chục = ${a * 10}, thêm ${b} đơn vị được ${a * 10 + b}.`); },
  () => {
    const a = rnd(10, 99); const b = Math.random() < 0.5 ? Math.floor(a / 10) * 10 + rnd(0, 9) : rnd(10, 99);
    return cmpQ(a, a, b, b);
  },
  () => {
    const s = shuffle([...Array(90).keys()].map((x) => x + 10)).slice(0, 3), big = Math.random() < 0.5;
    const ans = big ? Math.max(...s) : Math.min(...s);
    return choice(`Trong các số ${s.join(", ")}, số nào ${big ? "lớn nhất" : "bé nhất"}?`, ans, s.filter((x) => x !== ans),
      `So sánh ba số, ${ans} là số ${big ? "lớn nhất" : "bé nhất"}.`);
  },
  () => {
    const st = pick([1, 2, 5, 10]), s = st * rnd(0, Math.floor((100 - 3 * st) / st));
    return input(`Trên tia số, các vạch cách đều nhau:\n${s} – ${s + st} – ? – ${s + 3 * st}\nSố ở vạch có dấu ? là số nào?`, s + 2 * st,
      `Mỗi vạch cách nhau ${st} đơn vị nên ? = ${s + st} + ${st} = ${s + 2 * st}.`);
  },
  () => {
    const n = rnd(1, 89); if (n % 10 === 0) return input(`Số liền sau của ${n} là số nào?`, n + 1, `${n} + 1 = ${n + 1}`);
    const r = (Math.floor(n / 10) + 1) * 10;
    return input(`Số tròn chục nào lớn hơn ${n} và gần ${n} nhất?`, r, `Các số tròn chục: ..., ${r - 10}, ${r}, ... nên đó là ${r}.`);
  },
]),

topic("cong-tru-qua-10", "Cộng, trừ qua 10", "➕", false, "Cộng, trừ có nhớ trong phạm vi 20", [
  () => { const [a, b] = carryAdd10(); return input(`${a} + ${b} = ?`, a + b, `${a} + ${10 - a} = 10, rồi 10 + ${a + b - 10} = ${a + b}.`); },
  () => { const [a, b] = carryAdd10(); return input(`${a} + ... = ${a + b}`, b, `${a + b} − ${a} = ${b}.`); },
  () => { const [a, b] = carryAdd10(); return input(`${a} + ${b} = 10 + ?`, a + b - 10, `${a} + ${b} = ${a + b} = 10 + ${a + b - 10}.`); },
  () => { const a = rnd(2, 9); return input(`Muốn được 10 thì ${a} cần cộng thêm mấy?`, 10 - a, `${a} + ${10 - a} = 10.`); },
  () => {
    const [a, b] = carryAdd10(), [n1, n2] = two(), [o, e] = pick(OBJ);
    return input(`${n1} có ${a} ${o}, ${n2} cho thêm ${b} ${o}. Hỏi ${n1} có tất cả bao nhiêu ${o}?`, a + b, `${a} + ${b} = ${a + b}`, vis(e, a + b));
  },
  () => {
    const t = rnd(11, 18), [a, b] = carryAdd10(), s = a + b;
    const sums = shuffle([s - 2, s - 1, s + 1, s + 2].filter((x) => x >= 11 && x <= 18)).slice(0, 3);
    const mk = (v) => { const x = rnd(Math.max(2, v - 9), Math.min(9, v - 2)); return `${x} + ${v - x}`; };
    return choice(`Phép tính nào có kết quả bằng ${s}?`, mk(s), sums.map(mk), `Phép tính đúng có kết quả bằng ${s}.`);
  },
  () => { const [a, b] = carryAdd10(), c = a + b + pick([-2, -1, 0, 1, 2]); return cmpQ(`${a} + ${b}`, a + b, c, c); },
  () => { const [t, b, a] = borrowSub10(); return input(`${t} − ${b} = ?`, a, `${t} − ${b}: lấy 10 − ${b} = ${10 - b}, rồi ${10 - b} + ${t - 10} = ${a}.`); },
  () => { const [t, b, a] = borrowSub10(); return input(`${t} − ... = ${a}`, b, `${t} − ${a} = ${b}.`); },
  () => { const [t, b, a] = borrowSub10(); return input(`... − ${b} = ${a}`, t, `${a} + ${b} = ${t}.`); },
  () => {
    const [t, b, a] = borrowSub10(), [n1, n2] = two(), [o, e] = pick(OBJ);
    return input(`${n1} có ${t} ${o}, đã cho ${n2} ${b} ${o}. Hỏi ${n1} còn lại bao nhiêu ${o}?`, a, `${t} − ${b} = ${a}`, vis(e, t));
  },
  () => {
    const [t, b, a] = borrowSub10();
    const vals = shuffle([2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== a)).slice(0, 3);
    const mk = (v) => { const x = rnd(11, v + 9); return `${x} − ${x - v}`; };
    return choice(`Phép tính nào có kết quả bằng ${a}?`, mk(a), vals.map(mk), `Phép tính đúng có kết quả bằng ${a}.`);
  },
  () => { const [t, b, a] = borrowSub10(), c = a + pick([-2, -1, 0, 1, 2]); return cmpQ(`${t} − ${b}`, a, c, c); },
]),

topic("nhieu-hon-it-hon", "Nhiều hơn, ít hơn", "⚖️", false, "Bài toán về nhiều hơn, ít hơn một số đơn vị", [
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), x = rnd(5, 60), y = rnd(2, Math.min(30, 100 - x));
    return input(`${n1} có ${x} ${o}. ${n2} có nhiều hơn ${n1} ${y} ${o}. Hỏi ${n2} có bao nhiêu ${o}?`, x + y, `${x} + ${y} = ${x + y}`);
  },
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), x = rnd(12, 99), y = rnd(2, Math.min(40, x - 2));
    return input(`${n1} có ${x} ${o}. ${n2} có ít hơn ${n1} ${y} ${o}. Hỏi ${n2} có bao nhiêu ${o}?`, x - y, `${x} − ${y} = ${x - y}`);
  },
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), y = rnd(5, 50), x = rnd(y + 2, Math.min(99, y + 40));
    return input(`${n1} có ${x} ${o}, ${n2} có ${y} ${o}. Hỏi ${n1} nhiều hơn ${n2} bao nhiêu ${o}?`, x - y, `${x} − ${y} = ${x - y}`);
  },
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), y = rnd(5, 50), x = rnd(y + 2, Math.min(99, y + 40));
    return input(`${n1} có ${x} ${o}, ${n2} có ${y} ${o}. Hỏi ${n2} ít hơn ${n1} bao nhiêu ${o}?`, x - y, `${x} − ${y} = ${x - y}`);
  },
  () => {
    const [g1, g2] = pick([["Tổ Một", "Tổ Hai"], ["Lớp 2A", "Lớp 2B"], ["Thùng thứ nhất", "Thùng thứ hai"], ["Hàng trên", "Hàng dưới"]]);
    const [o] = pick([["cây"], ["quyển vở"], ["quả bóng"], ["cái ghế"]]), x = rnd(15, 60), y = rnd(3, 25);
    return input(`${g1} có ${x} ${o}. ${g2} có nhiều hơn ${g1} ${y} ${o}. Hỏi ${g2} có bao nhiêu ${o}?`, x + y, `${x} + ${y} = ${x + y}`);
  },
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), x = rnd(15, 90), y = rnd(3, 14), more = Math.random() < 0.5;
    const ans = more ? x + y : x - y, right = `${x} ${more ? "+" : "−"} ${y}`;
    return choice(`${n1} có ${x} ${o}. ${n2} có ${more ? "nhiều" : "ít"} hơn ${n1} ${y} ${o}. Chọn phép tính để tìm số ${o} của ${n2}:`,
      right, [`${x} ${more ? "−" : "+"} ${y}`, `${y} + ${y}`, `${x} + ${x}`], `${more ? "Nhiều hơn" : "Ít hơn"} thì ta ${more ? "cộng" : "trừ"}: ${right} = ${ans}.`);
  },
]),

topic("cong-tru-100", "Cộng, trừ có nhớ trong 100", "🧮", false, "Cộng, trừ có nhớ các số trong phạm vi 100", (() => {
  const addP = () => { let a, b; do { a = rnd(11, 89); b = rnd(6, 89); } while ((a % 10) + (b % 10) < 10 || a + b > 100); return [a, b]; };
  const subP = () => { let a, b; do { a = rnd(21, 99); b = rnd(6, a - 1); } while ((b % 10) <= (a % 10)); return [a, b]; };
  return [
    () => { const [a, b] = addP(); return input(`${a} + ${b} = ?`, a + b, `${a % 10} + ${b % 10} = ${a % 10 + b % 10}, viết ${(a + b) % 10} nhớ 1. Kết quả ${a + b}.`); },
    () => { const [a, b] = subP(); return input(`${a} − ${b} = ?`, a - b, `Hàng đơn vị không đủ trừ nên mượn 1 chục. Kết quả ${a - b}.`); },
    () => { const [a, b] = addP(); return input(`Đặt tính rồi tính: ${a} + ${b}`, a + b, `Đặt tính thẳng cột, cộng từ phải sang trái (nhớ khi cần): ${a} + ${b} = ${a + b}`); },
    () => { const [a, b] = subP(); return input(`Đặt tính rồi tính: ${a} − ${b}`, a - b, `Đặt tính thẳng cột, trừ từ phải sang trái (mượn khi cần): ${a} − ${b} = ${a - b}`); },
    () => { const [a, b] = addP(); return input(`${a} + ... = ${a + b}`, b, `Số hạng chưa biết = tổng − số hạng đã biết: ${a + b} − ${a} = ${b}`); },
    () => { const [a, b] = subP(); return input(`... − ${b} = ${a - b}`, a, `Số bị trừ = hiệu + số trừ: ${a - b} + ${b} = ${a}`); },
    () => { const [a, b] = subP(); return input(`${a} − ... = ${a - b}`, b, `Số trừ = số bị trừ − hiệu: ${a} − ${a - b} = ${b}`); },
    () => {
      const [a, b] = addP(), [n1, n2] = two(), [o] = pick(OBJ);
      return input(`${n1} có ${a} ${o}, ${n2} có ${b} ${o}. Hỏi hai bạn có tất cả bao nhiêu ${o}?`, a + b, `${a} + ${b} = ${a + b}`);
    },
    () => {
      const [a, b] = subP(), [n1] = two(), [o] = pick(OBJ);
      return input(`Cửa hàng của bác ${n1} có ${a} ${o}, đã bán ${b} ${o}. Hỏi còn lại bao nhiêu ${o}?`, a - b, `${a} − ${b} = ${a - b}`);
    },
    () => { const [a, b] = addP(), c = a + b + pick([-10, -3, -1, 0, 1, 4, 10]); return cmpQ(`${a} + ${b}`, a + b, c, c); },
    () => { const [a, b] = subP(), c = a - b + pick([-10, -3, -1, 0, 1, 4, 10]); return cmpQ(`${a} − ${b}`, a - b, Math.max(c, 0), Math.max(c, 0)); },
    () => { const [a, b] = addP(); return nc(`Kết quả của phép tính ${a} + ${b} là:`, a + b, `${a} + ${b} = ${a + b}`); },
    () => { const [a, b] = subP(); return nc(`Kết quả của phép tính ${a} − ${b} là:`, a - b, `${a} − ${b} = ${a - b}`); },
  ];
})()),

topic("phep-nhan", "Phép nhân – bảng nhân 2, 5", "✖️", false, "Tổng các số hạng bằng nhau, bảng nhân 2 và 5", [
  () => { const t = pick([2, 5]), k = rnd(2, 8); return input(`${rep(t + " + ", k - 1)}${t} = ${t} × ?`, k, `Có ${k} số hạng, mỗi số hạng là ${t} nên ${t} × ${k}.`); },
  () => {
    const t = pick([2, 5]), k = rnd(2, 6);
    return input(`Chuyển phép nhân thành tổng rồi tính: ${t} × ${k} = ${rep(t + " + ", k - 1)}${t} = ?`, t * k, `${t} được lấy ${k} lần: ${t * k}.`);
  },
  () => { const t = pick([2, 5]), k = rnd(1, 10), sw = Math.random() < 0.5; return input(sw ? `${k} × ${t} = ?` : `${t} × ${k} = ?`, t * k, `${t} × ${k} = ${t * k}`); },
  () => { const t = pick([2, 5]), k = rnd(1, 10); return input(`${t} × ... = ${t * k}`, k, `${t} × ${k} = ${t * k}`); },
  () => { const t = pick([2, 5]), k = rnd(1, 10); return input(`... × ${t} = ${t * k}`, k, `${k} × ${t} = ${t * k}`); },
  () => {
    const t = pick([2, 5]), k = rnd(2, 6), e = pick(["🍎", "🍊", "🐟", "⭐"]);
    return input(`Có ${k} nhóm, mỗi nhóm ${t} ${e}. Có tất cả bao nhiêu ${e}?`, t * k, `${t} × ${k} = ${t * k}`, { visual: Array(k).fill(rep(e, t)).join("  |  ") });
  },
  () => {
    const t = pick([2, 5]), k = rnd(2, 10), [c, th] = pick(CONT);
    return input(`Mỗi ${c} có ${t} ${th}. ${k} ${c} có tất cả bao nhiêu ${th}?`, t * k, `${t} × ${k} = ${t * k}`);
  },
  () => { const k = rnd(2, 10); return input(`Mỗi con gà có 2 cái chân. ${k} con gà có tất cả bao nhiêu cái chân?`, 2 * k, `2 × ${k} = ${2 * k}`); },
  () => { const k = rnd(2, 10); return input(`Mỗi bàn tay có 5 ngón. ${k} bàn tay có tất cả bao nhiêu ngón tay?`, 5 * k, `5 × ${k} = ${5 * k}`); },
  () => { const t = pick([2, 5]), k = rnd(2, 10); return nc(`Tính nhẩm: ${t} × ${k} = ?`, t * k, `${t} × ${k} = ${t * k}`); },
  () => {
    const t = pick([2, 5]), a = rnd(2, 9), c = t * a;
    return choice(`Trong phép nhân ${t} × ${a} = ${c}, số ${c} gọi là gì?`, "tích", ["thừa số", "tổng", "hiệu"], `Kết quả của phép nhân gọi là tích.`);
  },
  () => {
    const t = pick([2, 5]), k = rnd(2, 9), s = t * k, o = rnd(1, 5) * 10 + rnd(0, 9);
    return cmpQ(`${t} × ${k}`, s, o, o);
  },
]),

topic("phep-chia", "Phép chia – bảng chia 2, 5", "➗", false, "Chia đều, chia theo nhóm, bảng chia 2 và 5", [
  () => { const t = pick([2, 5]), q = rnd(1, 10); return input(`${t * q} : ${t} = ?`, q, `${t} × ${q} = ${t * q} nên ${t * q} : ${t} = ${q}.`); },
  () => { const t = pick([2, 5]), q = rnd(1, 10); return input(`${t * q} : ... = ${q}`, t, `${t * q} : ${t} = ${q}`); },
  () => { const t = pick([2, 5]), q = rnd(1, 10); return input(`... : ${t} = ${q}`, t * q, `${t} × ${q} = ${t * q}`); },
  () => { const t = pick([2, 5]), q = rnd(2, 10); return input(`Biết ${t} × ${q} = ${t * q}. Vậy ${t * q} : ${t} = ?`, q, `Từ phép nhân ta có phép chia: ${t * q} : ${t} = ${q}.`); },
  () => {
    const t = pick([2, 5]), q = rnd(2, 10), [c, th] = pick(CONT);
    return input(`Có ${t * q} ${th} chia đều vào ${t} ${c}. Hỏi mỗi ${c} có bao nhiêu ${th}?`, q, `${t * q} : ${t} = ${q}`);
  },
  () => {
    const t = pick([2, 5]), q = rnd(2, 10), [c, th] = pick(CONT);
    return input(`Có ${t * q} ${th}, xếp vào các ${c}, mỗi ${c} ${t} ${th}. Hỏi cần bao nhiêu ${c}?`, q, `${t * q} : ${t} = ${q}`);
  },
  () => {
    const t = pick([2, 5]), q = rnd(2, Math.floor(20 / t) + (t === 2 ? 0 : 0)), e = pick(["🍎", "🍪", "🎈", "⭐"]);
    return input(`Chia đều ${t * q} ${e} thành ${t} phần bằng nhau. Mỗi phần có bao nhiêu ${e}?`, q, `${t * q} : ${t} = ${q}`, vis(e, t * q));
  },
  () => {
    const t = pick([2, 5]), q = rnd(2, 10);
    return choice(`Trong phép chia ${t * q} : ${t} = ${q}, số ${q} gọi là gì?`, "thương", ["số bị chia", "số chia", "tích"], `Kết quả của phép chia gọi là thương.`);
  },
  () => { const t = pick([2, 5]), q = rnd(2, 10); return nc(`Tính nhẩm: ${t * q} : ${t} = ?`, q, `${t * q} : ${t} = ${q}`); },
  () => {
    const t = pick([2, 5]), q = rnd(2, 10), x = q + pick([-2, -1, 0, 1, 2, 3]);
    return cmpQ(`${t * q} : ${t}`, q, x, x);
  },
]),

topic("nhan-chia-3-4", "Bảng nhân, chia 3 và 4", "🧩", false, "Bảng nhân 3, 4 và bảng chia 3, 4", [
  () => { const t = pick([3, 4]), k = rnd(1, 10), sw = Math.random() < 0.3; return input(sw ? `${k} × ${t} = ?` : `${t} × ${k} = ?`, t * k, `${t} × ${k} = ${t * k}`); },
  () => { const t = pick([3, 4]), q = rnd(1, 10); return input(`${t * q} : ${t} = ?`, q, `${t} × ${q} = ${t * q} nên ${t * q} : ${t} = ${q}.`); },
  () => { const t = pick([3, 4]), k = rnd(1, 10); return input(`${t} × ... = ${t * k}`, k, `Tìm thừa số chưa biết: ${t * k} : ${t} = ${k}, vì ${t} × ${k} = ${t * k}.`); },
  () => { const t = pick([3, 4]), q = rnd(1, 10); return input(`${t * q} : ... = ${q}`, t, `${t} × ${q} = ${t * q} nên ${t * q} : ${t} = ${q}.`); },
  () => { const t = pick([3, 4]), k = rnd(2, 10); return input(`${t} × ${k} = ${t} × ${k - 1} + ?`, t, `Thêm một lần ${t}: ${t} × ${k} = ${t} × ${k - 1} + ${t}.`); },
  () => {
    const t = pick([3, 4]), k = rnd(2, 10), [c, th] = pick(CONT);
    return input(`Mỗi ${c} có ${t} ${th}. ${k} ${c} có tất cả bao nhiêu ${th}?`, t * k, `${t} × ${k} = ${t * k}`);
  },
  () => {
    const t = pick([3, 4]), q = rnd(2, 10), [c, th] = pick(CONT);
    return input(`Có ${t * q} ${th} chia đều vào ${t} ${c}. Hỏi mỗi ${c} có bao nhiêu ${th}?`, q, `${t * q} : ${t} = ${q}`);
  },
  () => {
    const t = pick([3, 4]), q = rnd(2, 10), [c, th] = pick(CONT);
    return input(`Có ${t * q} ${th}, mỗi ${c} đựng ${t} ${th}. Hỏi cần bao nhiêu ${c}?`, q, `${t * q} : ${t} = ${q}`);
  },
  () => { const k = rnd(2, 10); return input(`Mỗi chiếc xe ba bánh có 3 bánh. ${k} chiếc xe như vậy có tất cả bao nhiêu bánh?`, 3 * k, `3 × ${k} = ${3 * k}`); },
  () => { const k = rnd(2, 10); return input(`Mỗi con chó có 4 chân. ${k} con chó có tất cả bao nhiêu chân?`, 4 * k, `4 × ${k} = ${4 * k}`); },
  () => { const t = pick([3, 4]), k = rnd(2, 10); return nc(`Tính nhẩm: ${t} × ${k} = ?`, t * k, `${t} × ${k} = ${t * k}`); },
  () => { const t = pick([3, 4]), k = rnd(2, 9), x = t * k + pick([-3, -1, 0, 1, 2]); return cmpQ(`${t} × ${k}`, t * k, x, x); },
]),

topic("so-den-1000", "Các số đến 1000", "💯", false, "Đọc, viết, so sánh, cấu tạo số trăm – chục – đơn vị", [
  () => { const n = rnd(100, 999); return input(`Số “${readN(n)}” viết là số nào?`, n, `${readN(n)}: ${n}.`); },
  () => {
    const n = rnd(100, 999), st = pick([1, 10, 100]);
    return choice(`Số ${n} đọc là:`, readN(n), near(n, 3, { min: 100, max: 999, step: st }).map(readN), `${n} đọc là ${readN(n)}.`);
  },
  () => { const n = rnd(100, 999); return input(`Số ${n} gồm mấy trăm?`, Math.floor(n / 100), `${n} có chữ số hàng trăm là ${Math.floor(n / 100)}.`); },
  () => { const n = rnd(100, 999); return input(`Chữ số hàng chục của số ${n} là mấy?`, Math.floor(n / 10) % 10, `${n} = ${Math.floor(n / 100)} trăm ${Math.floor(n / 10) % 10} chục ${n % 10} đơn vị.`); },
  () => { const n = rnd(100, 999); return input(`Chữ số hàng đơn vị của số ${n} là mấy?`, n % 10, `${n} = ${Math.floor(n / 100)} trăm ${Math.floor(n / 10) % 10} chục ${n % 10} đơn vị.`); },
  () => { const h = rnd(1, 9), t = rnd(0, 9), o = rnd(0, 9); return input(`${h} trăm ${t} chục ${o} đơn vị là số nào?`, h * 100 + t * 10 + o, `${h * 100} + ${t * 10} + ${o} = ${h * 100 + t * 10 + o}`); },
  () => {
    const h = rnd(1, 9), t = rnd(0, 9), o = rnd(0, 9), n = h * 100 + t * 10 + o, w = pick([0, 1, 2]);
    const parts = [`${h * 100}`, `${t * 10}`, `${o}`], ans = [h * 100, t * 10, o][w];
    parts[w] = "...";
    return input(`${n} = ${parts.join(" + ")}`, ans, `${n} = ${h * 100} + ${t * 10} + ${o}`);
  },
  () => {
    const a = rnd(100, 999), b = Math.random() < 0.5 ? Math.floor(a / 100) * 100 + rnd(0, 99) : rnd(100, 999);
    return cmpQ(a, a, b, b);
  },
  () => { const n = rnd(100, 998); return input(`Số liền sau của ${n} là số nào?`, n + 1, `${n} + 1 = ${n + 1}`); },
  () => { const n = rnd(101, 999); return input(`Số liền trước của ${n} là số nào?`, n - 1, `${n} − 1 = ${n - 1}`); },
  () => {
    const st = pick([10, 100]), s = st === 10 ? rnd(10, 95) * 10 : rnd(1, 6) * 100;
    return input(`Tìm số thích hợp: ${s}, ${s + st}, ${s + 2 * st}, ?`, s + 3 * st, `Mỗi số hơn số liền trước ${st} đơn vị.`);
  },
  () => {
    const s = [...new Set([rnd(100, 999), rnd(100, 999), rnd(100, 999)])]; if (s.length < 3) return input(`Số liền sau của 499 là số nào?`, 500, `499 + 1 = 500`);
    const big = Math.random() < 0.5, ans = big ? Math.max(...s) : Math.min(...s);
    return choice(`Trong các số ${s.join(", ")}, số nào ${big ? "lớn nhất" : "bé nhất"}?`, ans, s.filter((x) => x !== ans), `So sánh hàng trăm trước, rồi hàng chục, hàng đơn vị.`);
  },
  () => { const n = rnd(1, 9) * 100; return input(`Số ${n === 1000 ? 1000 : n} gồm mấy trăm?`, n / 100, `${n} = ${n / 100} trăm.`); },
]),

topic("don-vi-do", "Đơn vị đo lường", "📏", false, "dm, m, km, mm, kg, lít – đổi và so sánh đơn vị", (() => {
  const conv = [["m", "dm", 10, 1, 10], ["m", "cm", 100, 1, 9], ["dm", "cm", 10, 1, 9], ["cm", "mm", 10, 1, 9], ["km", "m", 1000, 1, 1]];
  return [
    () => { const [a, b, r, lo, hi] = pick(conv), k = rnd(lo, hi); return input(`${k} ${a} = ... ${b}`, k * r, `1 ${a} = ${r} ${b} nên ${k} ${a} = ${k * r} ${b}.`, { unit: b }); },
    () => { const [a, b, r, lo, hi] = pick(conv), k = rnd(lo, hi); return input(`${k * r} ${b} = ... ${a}`, k, `${r} ${b} = 1 ${a} nên ${k * r} ${b} = ${k} ${a}.`, { unit: a }); },
    () => { const [a, b, r, lo, hi] = pick(conv), k = rnd(lo, hi); return input(`Một ${a} bằng bao nhiêu ${b}?`, r, `1 ${a} = ${r} ${b}.`, { unit: b }); },
    () => { const k = rnd(1, 9), d = k * 10 + pick([-5, -2, 0, 3, 5, 9]); return cmpQ(`${k} m`, k * 10, `${d} dm`, d); },
    () => { const k = rnd(1, 9), d = k * 100 + pick([-20, -1, 0, 4, 20, 90]); return cmpQ(`${k} m`, k * 100, `${d} cm`, d); },
    () => {
      const [t, ans, wrong] = pick([["Chiếc bút chì dài khoảng 15 ...", "cm", ["km", "kg", "lít"]], ["Quãng đường từ nhà đến thị xã dài khoảng 20 ...", "km", ["cm", "kg", "lít"]],
        ["Cột cờ của trường cao khoảng 8 ...", "m", ["kg", "lít", "mm"]], ["Con mèo nặng khoảng 4 ...", "kg", ["m", "lít", "cm"]],
        ["Bình nước đựng được 5 ...", "lít", ["kg", "m", "cm"]], ["Bao gạo nặng 10 ...", "kg", ["lít", "dm", "km"]]]);
      return choice(`Chọn đơn vị đo thích hợp: ${t}`, ans, wrong, `Đơn vị thích hợp là ${ans}.`);
    },
    () => { const a = rnd(10, 50), b = rnd(5, 40), [n1] = two(); return input(`Bao gạo nặng ${a} kg, bao ngô nặng ${b} kg. Cả hai bao nặng bao nhiêu ki-lô-gam?`, a + b, `${a} + ${b} = ${a + b}`, { unit: "kg" }); },
    () => { const a = rnd(20, 90), b = rnd(5, a - 5); return input(`Một can đựng ${a} lít dầu, đã dùng ${b} lít. Còn lại bao nhiêu lít dầu?`, a - b, `${a} − ${b} = ${a - b}`, { unit: "lít" }); },
    () => { const a = rnd(10, 60), b = rnd(3, 30); return input(`Sợi dây xanh dài ${a} dm, sợi dây đỏ dài ${b} dm. Cả hai sợi dài bao nhiêu đề-xi-mét?`, a + b, `${a} + ${b} = ${a + b}`, { unit: "dm" }); },
    () => { const c = rnd(2, 5), k = rnd(2, 8); return input(`Mỗi chai đựng ${c} lít nước. ${k} chai như vậy đựng bao nhiêu lít nước?`, c * k, `${c} × ${k} = ${c * k}`, { unit: "lít" }); },
    () => { const a = rnd(20, 60), b = rnd(5, 15), n = two(); return input(`${n[0]} cân nặng ${a} kg, ${n[1]} nhẹ hơn ${n[0]} ${b} kg. Hỏi ${n[1]} nặng bao nhiêu ki-lô-gam?`, a - b, `${a} − ${b} = ${a - b}`, { unit: "kg" }); },
    () => { const a = rnd(2, 9), b = rnd(2, 9); return input(`Đo một đoạn thẳng: ${a} dm + ${b} dm = ... dm`, a + b, `${a} + ${b} = ${a + b}`, { unit: "dm" }); },
  ];
})()),

topic("duong-gap-khuc-chu-vi", "Đường gấp khúc, chu vi", "📐", false, "Độ dài đường gấp khúc, chu vi hình tam giác, tứ giác", (() => {
  const triple = () => { let a, b, c; do { a = rnd(3, 25); b = rnd(3, 25); c = rnd(3, 25); } while (Math.max(a, b, c) >= a + b + c - Math.max(a, b, c)); return [a, b, c]; };
  return [
    () => {
      const u = pick(["cm", "dm", "m"]), n = pick([3, 4]), L = "ABCDE".slice(0, n + 1), s = Array.from({ length: n }, () => rnd(2, 30));
      const segs = s.map((v, i) => `${L[i]}${L[i + 1]} = ${v} ${u}`).join(", ");
      return input(`Đường gấp khúc ${L} có ${segs}. Độ dài đường gấp khúc ${L} là bao nhiêu ${u}?`, s.reduce((x, y) => x + y), `${s.join(" + ")} = ${s.reduce((x, y) => x + y)}`, { unit: u });
    },
    () => {
      const u = pick(["cm", "dm", "m"]), [a, b, c] = triple();
      return input(`Tam giác ABC có AB = ${a} ${u}, BC = ${b} ${u}, CA = ${c} ${u}. Chu vi tam giác ABC là bao nhiêu ${u}?`, a + b + c, `${a} + ${b} + ${c} = ${a + b + c}`, { unit: u });
    },
    () => {
      const u = pick(["cm", "dm", "m"]), s = [rnd(3, 25), rnd(3, 25), rnd(3, 25), rnd(3, 25)], p = s.reduce((x, y) => x + y);
      return input(`Tứ giác ABCD có AB = ${s[0]} ${u}, BC = ${s[1]} ${u}, CD = ${s[2]} ${u}, DA = ${s[3]} ${u}. Chu vi tứ giác ABCD là bao nhiêu ${u}?`, p, `${s.join(" + ")} = ${p}`, { unit: u });
    },
    () => {
      const u = pick(["cm", "dm"]), [a, b, c] = triple();
      return input(`Chu vi hình tam giác là ${a + b + c} ${u}. Hai cạnh dài ${a} ${u} và ${b} ${u}. Cạnh còn lại dài bao nhiêu ${u}?`, c, `${a + b + c} − ${a} − ${b} = ${c}`, { unit: u });
    },
    () => {
      const u = pick(["cm", "dm"]), a = rnd(2, 25);
      return input(`Một tứ giác có bốn cạnh bằng nhau, mỗi cạnh dài ${a} ${u}. Chu vi tứ giác đó là bao nhiêu ${u}?`, 4 * a, `${a} + ${a} + ${a} + ${a} = ${4 * a}`, { unit: u });
    },
    () => {
      const u = pick(["cm", "dm"]), n = pick([3, 4]), L = "ABCDE".slice(0, n + 1), s = Array.from({ length: n - 1 }, () => rnd(5, 25)), last = rnd(5, 25);
      const tot = s.reduce((x, y) => x + y, 0) + last;
      return input(`Đường gấp khúc ${L} dài ${tot} ${u}, trong đó ${s.map((v, i) => `${L[i]}${L[i + 1]} = ${v} ${u}`).join(", ")}. Đoạn ${L[n - 1]}${L[n]} dài bao nhiêu ${u}?`, last, `${tot} − ${s.join(" − ")} = ${last}`, { unit: u });
    },
    () => { const n = rnd(3, 7), L = "ABCDEFGH".slice(0, n); return input(`Đường gấp khúc ${L} gồm mấy đoạn thẳng?`, n - 1, `${n} điểm tạo thành ${n - 1} đoạn thẳng nối tiếp nhau.`); },
    () => {
      const [h, k, v] = pick([["tam giác", "cạnh", 3], ["tam giác", "đỉnh", 3], ["tứ giác", "cạnh", 4], ["tứ giác", "đỉnh", 4]]);
      return input(`Hình ${h} có mấy ${k}?`, v, `Hình ${h} có ${v} cạnh và ${v} đỉnh.`);
    },
    () => {
      const a = rnd(5, 30), b = rnd(5, 30), c = rnd(5, 30), [n1] = two();
      return input(`${n1} dùng một sợi dây uốn thành hình tam giác có ba cạnh dài ${a} cm, ${b} cm và ${c} cm. Sợi dây dài bao nhiêu xăng-ti-mét?`, a + b + c, `${a} + ${b} + ${c} = ${a + b + c}`, { unit: "cm" });
    },
  ];
})()),

topic("xem-dong-ho", "Xem đồng hồ", "🕒", false, "Giờ đúng, giờ và phút, giờ buổi chiều – tối", [
  () => { const h = rnd(1, 12); return input(pick(["Đồng hồ chỉ mấy giờ?", "Em hãy đọc giờ trên đồng hồ:", "Đồng hồ trong hình chỉ đúng mấy giờ?"]), h, `Kim ngắn chỉ số ${h}, kim dài chỉ số 12 nên là ${h} giờ.`, { visual: CLOCKS[h % 12], unit: "giờ" }); },
  () => { const h = rnd(1, 12); return input(`Kim ngắn chỉ số ${h}, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?`, h, `Kim dài chỉ số 12 là giờ đúng: ${h} giờ.`, { unit: "giờ" }); },
  () => { const h = rnd(1, 12), k = rnd(1, 11); return input(`Kim ngắn chỉ gần số ${h}, kim dài chỉ số ${k}. Đồng hồ chỉ ${h} giờ ... phút.`, 5 * k, `Kim dài chỉ số ${k} nghĩa là ${k} × 5 = ${5 * k} phút.`, { unit: "phút" }); },
  () => { const k = rnd(1, 11); return input(`Kim dài của đồng hồ chỉ vào số ${k}. Đó là bao nhiêu phút sau giờ đúng?`, 5 * k, `Mỗi số cách nhau 5 phút: ${k} × 5 = ${5 * k}.`, { unit: "phút" }); },
  () => { const m = rnd(1, 11) * 5, h = rnd(1, 12); return input(`Đồng hồ chỉ ${h} giờ ${m} phút. Kim dài chỉ vào số mấy?`, m / 5, `${m} : 5 = ${m / 5}.`); },
  () => { const h = rnd(1, 11), part = h <= 6 ? "chiều" : "tối"; return input(`${h} giờ ${part} còn gọi là mấy giờ?`, h + 12, `${h} + 12 = ${h + 12}`, { unit: "giờ" }); },
  () => { const h = rnd(13, 23); return input(`${h} giờ còn gọi là mấy giờ ${h <= 18 ? "chiều" : "tối"}?`, h - 12, `${h} − 12 = ${h - 12}`, { unit: "giờ" }); },
  () => {
    const [n1] = two(), h = rnd(1, 9), d = rnd(1, 12 - h > 3 ? 3 : 12 - h);
    return input(`${n1} bắt đầu làm bài lúc ${h} giờ. ${n1} làm trong ${d} giờ thì xong. Hỏi ${n1} làm xong lúc mấy giờ?`, h + d, `${h} + ${d} = ${h + d}`, { unit: "giờ" });
  },
  () => { const h1 = rnd(1, 9), h2 = rnd(h1 + 1, 12); return input(`Từ ${h1} giờ đến ${h2} giờ (cùng một buổi) là bao nhiêu giờ?`, h2 - h1, `${h2} − ${h1} = ${h2 - h1}`, { unit: "giờ" }); },
  () => { const k = rnd(1, 5); return input(`1 giờ có 60 phút. ${k} giờ có bao nhiêu phút?`, 60 * k, `60 × ${k} = ${60 * k}`, { unit: "phút" }); },
  () => { const m = pick([15, 30, 45]); return choice(`Kim dài chỉ số ${m / 5}, tức là mấy phút?`, `${m} phút`, [`${m + 5} phút`, `${m - 5} phút`, `${m + 10} phút`], `${m / 5} × 5 = ${m}`); },
]),

topic("ngay-thang", "Ngày, tháng và lịch", "📅", false, "Thứ trong tuần, ngày trong tháng, tuần lễ, tháng trong năm", [
  () => { const m = pick([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), d = [4, 6, 9, 11].includes(m) ? 30 : 31; return input(`Tháng ${m} có bao nhiêu ngày?`, d, `Tháng ${m} có ${d} ngày.`, { unit: "ngày" }); },
  () => { const w = rnd(0, 6), n = rnd(1, 14); return dayChoice(`Hôm nay là ${DAYS[w]}. Sau ${n} ngày nữa là thứ mấy?`, (w + n) % 7, `Đếm tiếp ${n} ngày từ ${DAYS[w]}.`); },
  () => { const w = rnd(0, 6); return dayChoice(`Hôm nay là ${DAYS[w]}. Ngày mai là thứ mấy?`, (w + 1) % 7, `Sau ${DAYS[w]} là ${DAYS[(w + 1) % 7]}.`); },
  () => { const w = rnd(0, 6); return dayChoice(`Hôm nay là ${DAYS[w]}. Hôm qua là thứ mấy?`, (w + 6) % 7, `Trước ${DAYS[w]} là ${DAYS[(w + 6) % 7]}.`); },
  () => { const d = rnd(2, 28), w = rnd(0, 6); const base = 1 + 7 * Math.floor((d - 1) / 7); return dayChoice(`Ngày 1 của tháng này là ${DAYS[w]}. Ngày ${d} của tháng này là thứ mấy?`, (w + d - 1) % 7, `Cứ 7 ngày thì thứ lặp lại: ngày 1, 8, 15, 22 cùng là ${DAYS[w]}. ${d === base ? `Ngày ${d} cùng thứ với ngày 1.` : `Ngày ${base} là ${DAYS[w]}, đếm tiếp ${d - base} ngày đến ngày ${d}.`}`); },
  () => { const d = rnd(1, 15), n = rnd(2, 13), m = rnd(1, 12); return input(`Hôm nay là ngày ${d} tháng ${m}. ${n} ngày nữa là ngày mấy của tháng ${m}?`, d + n, `${d} + ${n} = ${d + n}`); },
  () => { const a = rnd(1, 20), b = rnd(a + 2, 28); return input(`Hôm nay là ngày ${a}. Còn mấy ngày nữa thì đến ngày ${b} cùng tháng?`, b - a, `${b} − ${a} = ${b - a}`, { unit: "ngày" }); },
  () => { const k = rnd(2, 6); return input(`1 tuần lễ có 7 ngày. ${k} tuần lễ có bao nhiêu ngày?`, 7 * k,   `${rep("7 + ", k - 1)}7 = ${7 * k}`, { unit: "ngày" }); },
    () => { const k = rnd(2, 5); return input(`${7 * k} ngày bằng mấy tuần lễ?`, k, `Cứ 7 ngày là 1 tuần lễ: đếm thêm 7 (${Array.from({ length: k }, (_, i) => 7 * (i + 1)).join(", ")}) được ${k} lần nên là ${k} tuần.`, { unit: "tuần" }); },
  () => { const m = rnd(1, 12); return input(`Tháng liền sau tháng ${m} là tháng mấy?`, (m % 12) + 1, `Một năm có 12 tháng, sau tháng ${m} là tháng ${(m % 12) + 1}.`); },
  () => { const m = rnd(1, 12); return input(`Tháng liền trước tháng ${m} là tháng mấy?`, m === 1 ? 12 : m - 1, `Tháng liền trước tháng ${m} là tháng ${m === 1 ? 12 : m - 1}.`); },
  () => { const a = rnd(1, 11), b = rnd(a + 1, 12); return input(`Từ tháng ${a} đến tháng ${b} của cùng một năm cách nhau mấy tháng?`, b - a, `${b} − ${a} = ${b - a}`, { unit: "tháng" }); },
]),

topic("cong-tru-1000", "Cộng, trừ trong 1000", "🏔️", false, "Cộng, trừ (có nhớ) các số có ba chữ số", (() => {
  const addP = () => { const a = rnd(101, 899); return [a, rnd(11, Math.min(999 - a, 899))]; };
  const subP = () => { const a = rnd(201, 999); return [a, rnd(11, a - 1)]; };
  return [
    () => { const [a, b] = addP(); return input(`${a} + ${b} = ?`, a + b, `Cộng từ phải sang trái, nhớ sang hàng liền trước: ${a + b}.`); },
    () => { const [a, b] = subP(); return input(`${a} − ${b} = ?`, a - b, `Trừ từ phải sang trái, mượn khi cần: ${a - b}.`); },
    () => { const [a, b] = addP(); return input(`Đặt tính rồi tính: ${a} + ${b}`, a + b, `Đặt tính thẳng cột, cộng từ phải sang trái (nhớ khi cần): ${a} + ${b} = ${a + b}`); },
    () => { const [a, b] = subP(); return input(`Đặt tính rồi tính: ${a} − ${b}`, a - b, `Đặt tính thẳng cột, trừ từ phải sang trái (mượn khi cần): ${a} − ${b} = ${a - b}`); },
    () => { const a = rnd(1, 6) * 100, b = rnd(1, 9 - a / 100) * 100; return input(`Tính nhẩm: ${a} + ${b} = ?`, a + b, `${a / 100} trăm + ${b / 100} trăm = ${(a + b) / 100} trăm.`); },
    () => { const a = rnd(3, 9) * 100, b = rnd(1, a / 100 - 1) * 100; return input(`Tính nhẩm: ${a} − ${b} = ?`, a - b, `${a / 100} trăm − ${b / 100} trăm = ${(a - b) / 100} trăm.`); },
    () => { const [a, b] = addP(); return input(`${a} + ... = ${a + b}`, b, `${a + b} − ${a} = ${b}`); },
    () => { const [a, b] = subP(); return input(`... − ${b} = ${a - b}`, a, `${a - b} + ${b} = ${a}`); },
    () => {
      const [a, b] = addP(), [o] = pick([["quyển sách"], ["viên gạch"], ["quả bóng"], ["cái bút"]]);
      return input(`Thư viện có ${a} ${o} cũ và mua thêm ${b} ${o} mới. Hỏi thư viện có tất cả bao nhiêu ${o}?`, a + b, `${a} + ${b} = ${a + b}`);
    },
    () => {
      const [a, b] = subP(), [o] = pick([["kg gạo"], ["quả cam"], ["viên bi"], ["quyển vở"]]);
      return input(`Một cửa hàng có ${a} ${o}, đã bán ${b} ${o}. Hỏi cửa hàng còn lại bao nhiêu ${o}?`, a - b, `${a} − ${b} = ${a - b}`);
    },
    () => { const [a, b] = addP(), c = a + b + pick([-100, -10, -1, 0, 1, 10, 100]); return cmpQ(`${a} + ${b}`, a + b, c, c); },
    () => { const [a, b] = subP(), c = Math.max(0, a - b + pick([-100, -10, -1, 0, 1, 10, 100])); return cmpQ(`${a} − ${b}`, a - b, c, c); },
    () => { const [a, b] = addP(); return nc(`Tổng của ${a} và ${b} là:`, a + b, `${a} + ${b} = ${a + b}`, {}); },
    () => { const [a, b] = subP(); return nc(`Hiệu của ${a} và ${b} là:`, a - b, `${a} − ${b} = ${a - b}`); },
  ];
})()),

topic("toan-loi-van", "Bài toán có lời văn", "📖", false, "Giải bài toán một bước tính: cộng, trừ, nhân, chia", [
  () => {
    const [n1, n2] = two(), [o, e] = pick(OBJ), a = rnd(10, 60), b = rnd(5, Math.min(30, 100 - a));
    return input(`${n1} có ${a} ${o}. ${n2} cho thêm ${n1} ${b} ${o}. Hỏi ${n1} có tất cả bao nhiêu ${o}?`, a + b, `Thêm thì cộng: ${a} + ${b} = ${a + b}`);
  },
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), a = rnd(20, 90), b = rnd(5, a - 3);
    return input(`${n1} có ${a} ${o}. ${n1} tặng ${n2} ${b} ${o}. Hỏi ${n1} còn lại bao nhiêu ${o}?`, a - b, `Tặng đi thì trừ: ${a} − ${b} = ${a - b}`);
  },
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), a = rnd(10, 50), b = rnd(10, 50);
    return input(`${n1} có ${a} ${o}, ${n2} có ${b} ${o}. Hỏi cả hai bạn có tất cả bao nhiêu ${o}?`, a + b, `Gộp lại thì cộng: ${a} + ${b} = ${a + b}`);
  },
  () => {
    const [o] = pick([["học sinh"]]), a = rnd(20, 45), b = rnd(10, 45), cl = pick(["2A", "2B", "2C"]);
    return input(`Lớp ${cl} có ${a} bạn nữ và ${b} bạn nam. Hỏi lớp ${cl} có tất cả bao nhiêu ${o}?`, a + b, `${a} + ${b} = ${a + b}`);
  },
  () => {
    const a = rnd(30, 100), b = rnd(10, a - 5), th = pick(["quả cam", "cái ghế", "quyển vở", "cây bút"]);
    return input(`Trong kho có ${a} ${th}, trong đó ${b} ${th} màu đỏ, còn lại màu xanh. Hỏi có bao nhiêu ${th} màu xanh?`, a - b, `${a} − ${b} = ${a - b}`);
  },
  () => {
    const t = rnd(2, 5), k = rnd(2, 9), [c, th] = pick(CONT);
    return input(`Mỗi ${c} có ${t} ${th}. Hỏi ${k} ${c} có tất cả bao nhiêu ${th}?`, t * k, `Mỗi ${c} ${t} ${th}, lấy ${k} lần: ${t} × ${k} = ${t * k}`);
  },
  () => {
    const t = rnd(2, 5), q = rnd(2, 9), [c, th] = pick(CONT);
    return input(`Có ${t * q} ${th} chia đều vào ${t} ${c}. Hỏi mỗi ${c} có bao nhiêu ${th}?`, q, `${t * q} : ${t} = ${q}`);
  },
  () => {
    const t = rnd(2, 5), q = rnd(2, 9), [c, th] = pick(CONT);
    return input(`Có ${t * q} ${th}, cứ ${t} ${th} xếp vào một ${c}. Hỏi xếp được bao nhiêu ${c}?`, q, `${t * q} : ${t} = ${q}`);
  },
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), a = rnd(5, 40), b = rnd(a + 1, 60), gop = Math.random() < 0.5;
    const right = gop ? `${a} + ${b}` : `${b} − ${a}`;
    return choice(gop ? `${n1} có ${a} ${o}, ${n2} có ${b} ${o}. Muốn biết cả hai bạn có bao nhiêu ${o}, ta tính:`
      : `${n1} có ${a} ${o}, ${n2} có ${b} ${o}. Muốn biết ${n2} có nhiều hơn ${n1} bao nhiêu ${o}, ta tính:`,
      right, gop ? [`${b} − ${a}`, `${a} × ${b}`] : [`${a} + ${b}`, `${a} × ${b}`], `Phép tính đúng là ${right}.`);
  },
  () => {
    const a = rnd(2, 5), b = rnd(2, 9), n = rnd(5, 40);
    return input(`Mẹ mua ${b} gói bánh, mỗi gói có ${a} cái bánh. Mẹ mua tất cả bao nhiêu cái bánh?`, a * b, `${a} × ${b} = ${a * b}`);
  },
]),

/* ---------- NÂNG CAO ---------- */
topic("tim-x", "Tìm x", "❓", true, "Tìm số chưa biết trong phép cộng, trừ, nhân, chia", [
  () => { const x = rnd(3, 70), a = rnd(5, 100 - x); return input(`Tìm x: x + ${a} = ${x + a}`, x, `x là số hạng chưa biết: x = tổng − số hạng đã biết = ${x + a} − ${a} = ${x}`); },
  () => { const x = rnd(3, 70), a = rnd(5, 100 - x); return input(`Tìm x: ${a} + x = ${x + a}`, x, `x là số hạng chưa biết: x = tổng − số hạng đã biết = ${x + a} − ${a} = ${x}`); },
  () => { const a = rnd(5, 50), b = rnd(5, 100 - a); return input(`Tìm x: x − ${a} = ${b}`, a + b, `x là số bị trừ: x = hiệu + số trừ = ${b} + ${a} = ${a + b}`); },
  () => { const a = rnd(20, 100), b = rnd(5, a - 5); return input(`Tìm x: ${a} − x = ${b}`, a - b, `x là số trừ: x = số bị trừ − hiệu = ${a} − ${b} = ${a - b}`); },
  () => { const t = rnd(2, 5), x = rnd(1, 10); return input(`Tìm x: x × ${t} = ${t * x}`, x, `x là thừa số chưa biết: x = tích : thừa số đã biết = ${t * x} : ${t} = ${x}`); },
  () => { const t = rnd(2, 5), x = rnd(1, 10); return input(`Tìm x: ${t} × x = ${t * x}`, x, `x là thừa số chưa biết: x = tích : thừa số đã biết = ${t * x} : ${t} = ${x}`); },
  () => { const t = rnd(2, 5), q = rnd(1, 10); return input(`Tìm x: x : ${t} = ${q}`, t * q, `x là số bị chia: x = thương × số chia = ${q} × ${t} = ${t * q}`); },
  () => { const t = rnd(2, 5), q = rnd(2, 10); return input(`Tìm x: ${t * q} : x = ${q}`, t, `x là số chia: x = số bị chia : thương = ${t * q} : ${q} = ${t}, vì ${t} × ${q} = ${t * q}`); },
  () => { const a = rnd(5, 30), b = rnd(5, 30), c = rnd(2, a + b - 2); return input(`Tìm x: x + ${c} = ${a} + ${b}`, a + b - c, `x = ${a + b} − ${c} = ${a + b - c}`); },
  () => { const [n1] = two(), x = rnd(5, 60), a = rnd(5, 100 - x), [o] = pick(OBJ); return input(`${n1} có một số ${o}. Được cho thêm ${a} ${o} thì có ${x + a} ${o}. Lúc đầu ${n1} có bao nhiêu ${o}?`, x, `${x + a} − ${a} = ${x}`); },
  () => { const [n1] = two(), a = rnd(5, 40), b = rnd(5, 50), [o] = pick(OBJ); return input(`${n1} có một số ${o}, cho bạn ${a} ${o} thì còn ${b} ${o}. Lúc đầu ${n1} có bao nhiêu ${o}?`, a + b, `${b} + ${a} = ${a + b}`); },
  () => { const t = rnd(2, 5), x = rnd(2, 10), a = rnd(1, 20); return input(`Tìm x: x × ${t} + ${a} = ${t * x + a}`, x, `x × ${t} = ${t * x + a} − ${a} = ${t * x}, nên x = ${x}.`); },
]),

topic("quy-luat-day-so", "Quy luật dãy số", "🔁", true, "Tìm số hoặc hình tiếp theo theo quy luật", [
  () => { const d = pick([2, 3, 4, 5, 6, 7, 8, 9, 10]), s = rnd(1, 30), t = [0, 1, 2, 3].map((i) => s + i * d); return input(`Tìm số tiếp theo: ${t.join(", ")}, ?`, s + 4 * d, `Mỗi số hơn số liền trước ${d}.`); },
  () => { const d = pick([2, 3, 4, 5, 6, 7, 8, 9, 10]), s = d * 5 + rnd(1, 30), t = [0, 1, 2, 3].map((i) => s - i * d); return input(`Tìm số tiếp theo: ${t.join(", ")}, ?`, s - 4 * d, `Mỗi số kém số liền trước ${d}.`); },
  () => {
    const d = pick([2, 3, 4, 5, 10]), s = rnd(1, 20), p = rnd(1, 3), t = [0, 1, 2, 3, 4].map((i) => s + i * d);
    const ans = t[p]; t[p] = "?";
    return input(`Tìm số còn thiếu: ${t.join(", ")}`, ans, `Hai số liền nhau hơn kém nhau ${d}.`);
  },
  () => { const s = rnd(1, 20), t = [s, s + 1, s + 3, s + 6, s + 10]; return input(`Tìm số tiếp theo: ${t.join(", ")}, ?`, s + 15, `Các số hơn nhau 1, 2, 3, 4, rồi 5: ${s + 10} + 5 = ${s + 15}.`); },
  () => { const s = rnd(1, 4), t = [s, 2 * s, 4 * s, 8 * s]; return input(`Tìm số tiếp theo: ${t.join(", ")}, ?`, 16 * s, `Mỗi số gấp đôi số liền trước.`); },
  () => {
    const s = rnd(10, 30), a = rnd(5, 9), b = rnd(1, 4), t = [s, s + a, s + a - b, s + 2 * a - b, s + 2 * a - 2 * b];
    return input(`Dãy số cộng rồi trừ lần lượt: ${t.join(", ")}, ?`, s + 3 * a - 2 * b, `Quy luật: cộng ${a}, trừ ${b}, cộng ${a}, trừ ${b}, ...`);
  },
  () => {
    const e = shuffle(["🔴", "🔵", "🟢", "🟡"]).slice(0, 3), pat = pick([[0, 1, 1], [0, 0, 1], [0, 1, 2]]), n = rnd(4, 8);
    const seq = Array.from({ length: n }, (_, i) => e[pat[i % 3]]), ans = e[pat[n % 3]];
    return choice(`Hình nào tiếp theo?\n${seq.join(" ")} ?`, ans, e.filter((x) => x !== ans), `Các hình lặp lại theo nhóm ${pat.length} hình.`, { visual: seq.join(" ") });
  },
  () => { const d = rnd(2, 5), n = rnd(6, 10); return input(`Dãy số: ${d}, ${2 * d}, ${3 * d}, ${4 * d}, ... Số thứ ${n} của dãy là số nào?`, d * n, `Mỗi số hơn số liền trước ${d}. Số thứ ${n} là ${d} × ${n} = ${d * n}.`); },
]),

topic("nhieu-buoc", "Bài toán nhiều bước", "🧠", true, "Giải bài toán cần hai bước tính, tổng – hiệu", [
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), a = rnd(20, 60), b = rnd(5, a - 5), c = rnd(3, 20);
    return input(`${n1} có ${a} ${o}. ${n1} cho ${n2} ${b} ${o}, sau đó được mẹ mua thêm ${c} ${o}. Hỏi ${n1} có bao nhiêu ${o}?`, a - b + c, `${a} − ${b} = ${a - b}; ${a - b} + ${c} = ${a - b + c}`);
  },
  () => {
    const [c, th] = pick(CONT), k = rnd(2, 8), t = rnd(2, 5), r = rnd(1, k * t - 1);
    return input(`Có ${k} ${c}, mỗi ${c} có ${t} ${th}. Đã lấy đi ${r} ${th}. Hỏi còn lại bao nhiêu ${th}?`, k * t - r, `${t} × ${k} = ${t * k}; ${t * k} − ${r} = ${t * k - r}`);
  },
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), a = rnd(10, 40), b = rnd(3, 20);
    return input(`${n1} có ${a} ${o}. ${n2} có nhiều hơn ${n1} ${b} ${o}. Hỏi cả hai bạn có tất cả bao nhiêu ${o}?`, 2 * a + b, `${n2} có ${a} + ${b} = ${a + b}; cả hai: ${a} + ${a + b} = ${2 * a + b}`);
  },
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), a = rnd(15, 50), b = rnd(3, 12);
    return input(`${n1} có ${a} ${o}. ${n2} có ít hơn ${n1} ${b} ${o}. Hỏi cả hai bạn có tất cả bao nhiêu ${o}?`, 2 * a - b, `${n2} có ${a} − ${b} = ${a - b}; cả hai: ${a} + ${a - b} = ${2 * a - b}`);
  },
  () => {
    const [n1, n2] = two(), [o] = pick(OBJ), y = rnd(5, 40), d = rnd(2, 20);
    return input(`${n1} và ${n2} có tất cả ${2 * y + d} ${o}. ${n1} có nhiều hơn ${n2} ${d} ${o}. Hỏi ${n2} có bao nhiêu ${o}?`, y,
      `Bớt ${d} ${o} của ${n1} thì hai bạn có số ${o} bằng nhau và cộng lại là ${2 * y + d} − ${d} = ${2 * y}. Hai số bằng nhau: ${y} + ${y} = ${2 * y}, nên mỗi số là ${y}.`);
  },
  () => {
    const [n1] = two(), k = rnd(2, 5), q = rnd(3, 10), e = rnd(1, q - 1);
    return input(`Mẹ chia đều ${k * q} cái kẹo cho ${k} bạn. Sau đó mỗi bạn ăn ${e} cái. Hỏi mỗi bạn còn lại bao nhiêu cái kẹo?`, q - e, `${k * q} : ${k} = ${q}; ${q} − ${e} = ${q - e}`);
  },
  () => {
    const a = rnd(10, 40), b = rnd(10, 40), c = rnd(5, 30), [o] = pick(OBJ);
    return input(`Buổi sáng cửa hàng bán ${a} ${o}, buổi chiều bán ${b} ${o}, còn lại ${c} ${o}. Hỏi lúc đầu cửa hàng có bao nhiêu ${o}?`, a + b + c, `${a} + ${b} + ${c} = ${a + b + c}`);
  },
  () => {
    const t = rnd(2, 5), k = rnd(2, 8), a = rnd(3, 30), [n1] = two();
    return input(`${n1} xếp ${k} hàng, mỗi hàng ${t} chiếc xe, rồi xếp thêm ${a} chiếc nữa. Hỏi ${n1} có tất cả bao nhiêu chiếc xe?`, t * k + a, `${t} × ${k} = ${t * k}; ${t * k} + ${a} = ${t * k + a}`);
  },
]),

topic("o-vuong-chu-so", "Điền số vào ô vuông", "🔲", true, "Tìm chữ số bị che trong phép tính", [
  () => {
    const a = rnd(11, 80), b = rnd(11, 99 - a), s = a + b, w = pick([0, 1, 2]), p = pick([0, 1]);
    const arr = [a, b, s].map(String), ans = arr[w][p]; arr[w] = p ? arr[w][0] + "□" : "□" + arr[w][1];
    return input(`Điền chữ số thích hợp vào ô vuông:\n${arr[0]} + ${arr[1]} = ${arr[2]}`, ans, `Tính ngược lại từ phép tính đã cho: ${a} + ${b} = ${s}.`);
  },
  () => {
    const a = rnd(40, 99), b = rnd(11, a - 10), s = a - b, w = pick([0, 1, 2]), p = pick([0, 1]);
    const arr = [a, b, s].map(String), ans = arr[w][p]; arr[w] = p ? arr[w][0] + "□" : "□" + arr[w][1];
    return input(`Điền chữ số thích hợp vào ô vuông:\n${arr[0]} − ${arr[1]} = ${arr[2]}`, ans, `Tính ngược lại từ phép tính đã cho: ${a} − ${b} = ${s}.`);
  },
  () => { const t = rnd(1, 9), u = rnd(1, 9); return input(`Chữ số lớn nhất có thể điền vào ô vuông để ${t}□ < ${t}${u} là mấy?`, u - 1, `Chữ số hàng chục giống nhau, nên □ phải bé hơn ${u}; lớn nhất là ${u - 1}.`); },
  () => { const t = rnd(1, 9), u = rnd(0, 8); return input(`Chữ số bé nhất có thể điền vào ô vuông để ${t}□ > ${t}${u} là mấy?`, u + 1, `□ phải lớn hơn ${u}; bé nhất là ${u + 1}.`); },
  () => { const a = rnd(1, 9), s = rnd(a, a + 9 > 18 ? 18 : a + 9); return input(`Số có hai chữ số, chữ số hàng chục là ${a} và tổng hai chữ số bằng ${s}. Số đó là số nào?`, a * 10 + (s - a), `Chữ số hàng đơn vị là ${s} − ${a} = ${s - a}.`); },
  () => {
    const a = rnd(1, 8), b = rnd(0, 9), n = 10 * a + b, m = rnd(1, 9), s = n + m;
    return input(`Số có hai chữ số nào cộng với ${m} được ${s}?`, n, `${s} − ${m} = ${n}`);
  },
]),

topic("gap-chia-tuoi", "Gấp lên, chia đều, tuổi", "🎂", true, "Gấp một số lên nhiều lần, chia thành phần bằng nhau, bài toán tuổi", [
  () => { const [n1, n2] = two(), [o] = pick(OBJ), a = rnd(2, 20), k = rnd(2, Math.min(5, Math.floor(100 / a))); return input(`${n1} có ${a} ${o}. ${n2} có gấp ${k} lần số ${o} của ${n1}. Hỏi ${n2} có bao nhiêu ${o}?`, a * k, `${a} × ${k} = ${a * k}`); },
  () => { const a = rnd(2, 5), k = rnd(2, 8); return input(`Sợi dây xanh dài ${a} dm, sợi dây đỏ dài ${a * k} dm. Sợi dây đỏ dài gấp mấy lần sợi dây xanh?`, k, `Tìm ${a * k} gồm mấy lần ${a}: ${a} × ${k} = ${a * k} nên ${a * k} : ${a} = ${k}`, { unit: "lần" }); },
  () => { const a = rnd(2, 10), k = rnd(2, 5); return input(`Sợi dây dài ${a * k} dm được cắt thành ${k} đoạn bằng nhau. Mỗi đoạn dài bao nhiêu đề-xi-mét?`, a, `${a * k} : ${k} = ${a}`, { unit: "dm" }); },
  () => { const [n1, n2] = two(), [o] = pick(OBJ), b = rnd(2, 10), k = rnd(2, 5); return input(`${n1} có ${b * k} ${o}, gấp ${k} lần số ${o} của ${n2}. Hỏi ${n2} có bao nhiêu ${o}?`, b, `${b * k} : ${k} = ${b}`); },
  () => { const [n1] = two(), a = rnd(4, 12), m = rnd(20, 30); return input(`${n1} năm nay ${a} tuổi, mẹ hơn ${n1} ${m} tuổi. Hỏi năm nay mẹ bao nhiêu tuổi?`, a + m, `${a} + ${m} = ${a + m}`, { unit: "tuổi" }); },
  () => { const [n1] = two(), a = rnd(5, 10), k = rnd(2, 6); return input(`${n1} năm nay ${a} tuổi. ${k} năm nữa ${n1} bao nhiêu tuổi?`, a + k, `${a} + ${k} = ${a + k}`, { unit: "tuổi" }); },
  () => { const [n1, n2] = two(), b = rnd(4, 9), d = rnd(2, 6), k = rnd(2, 5); return input(`${n1} hơn ${n2} ${d} tuổi. Năm nay ${n2} ${b} tuổi. Hỏi ${k} năm nữa ${n1} bao nhiêu tuổi?`, b + d + k, `${b} + ${d} + ${k} = ${b + d + k}`, { unit: "tuổi" }); },
  () => { const [n1] = two(), a = rnd(7, 12), k = rnd(2, 5); return input(`Cách đây ${k} năm ${n1} ${a} tuổi. Năm nay ${n1} bao nhiêu tuổi?`, a + k, `${a} + ${k} = ${a + k}`, { unit: "tuổi" }); },
  () => { const m = rnd(28, 40), a = rnd(5, 12); return input(`Mẹ năm nay ${m} tuổi, con ${a} tuổi. Mẹ hơn con bao nhiêu tuổi?`, m - a, `${m} − ${a} = ${m - a}`, { unit: "tuổi" }); },
  () => { const k = rnd(3, 5), q = rnd(3, 9); return input(`${k * q} bạn xếp thành ${k} hàng có số bạn bằng nhau. Mỗi hàng có bao nhiêu bạn?`, q, `${k * q} : ${k} = ${q}`); },
]),

topic("bieu-thuc", "Biểu thức có ngoặc", "🔣", true, "Tính giá trị biểu thức có dấu ngoặc đơn và nhiều phép tính", [
  () => { const [s, v] = pick(exprs)(); return input(`Tính giá trị biểu thức: ${s}`, v, `Làm trong ngoặc trước, nhân chia trước, cộng trừ sau: ${s} = ${v}.`); },
  () => { const [s, v] = pick(exprs)(); return input(`${s} = ?`, v, `${s} = ${v}`); },
  () => {
    let e1, e2; do { e1 = pick(exprs)(); e2 = pick(exprs)(); } while (false);
    return cmpQ(e1[0], e1[1], e2[0], e2[1]);
  },
  () => {
    let es; do { es = [pick(exprs)(), pick(exprs)(), pick(exprs)()]; } while (new Set(es.map((e) => e[1])).size < 3);
    const big = Math.random() < 0.5, ans = es.reduce((m, e) => (big ? e[1] > m[1] : e[1] < m[1]) ? e : m);
    return choice(`Biểu thức nào có giá trị ${big ? "lớn nhất" : "bé nhất"}?`, ans[0], es.filter((e) => e !== ans).map((e) => e[0]), `Tính từng biểu thức: ${es.map((e) => e[0] + " = " + e[1]).join("; ")}.`);
  },
  () => { const a = rnd(5, 30), b = rnd(5, 30), c = rnd(2, a + b - 1); return input(`(... + ${b}) − ${c} = ${a + b - c}`, a, `${a + b - c} + ${c} = ${a + b}, ${a + b} − ${b} = ${a}.`); },
  () => { const t = rnd(2, 5), a = rnd(1, 9), b = rnd(1, 9); return input(`${t} × (... + ${b}) = ${t * (a + b)}`, a, `${t * (a + b)} : ${t} = ${a + b}, ${a + b} − ${b} = ${a}.`); },
  () => { const a = rnd(10, 40), b = rnd(10, 40), c = rnd(1, 30), s = a + b - c; return nc(`Tính: (${a} + ${b}) − ${c}`, s, `(${a} + ${b}) − ${c} = ${s}`); },
]),

topic("tien-can-dem", "Tiền, cân, đong, đếm, suy luận", "💰", true, "Bài toán tiền Việt Nam, cân thăng bằng, đong nước, đếm cách và suy luận", [
  () => { const a = rnd(2, 9), b = rnd(2, 9), p = pick([20, 50]), [n1] = two(); return input(`${n1} mua bút giá ${a} nghìn đồng và vở giá ${b} nghìn đồng. ${n1} đưa cô bán hàng ${p} nghìn đồng. Cô trả lại ${n1} bao nhiêu nghìn đồng?`, p - a - b, `${a} + ${b} = ${a + b}; ${p} − ${a + b} = ${p - a - b}`, { unit: "nghìn đồng" }); },
  () => { const a = rnd(2, 5), k = rnd(2, 9); return input(`Một cái kẹo mút giá ${a} nghìn đồng. Mua ${k} cái kẹo như vậy hết bao nhiêu nghìn đồng?`, a * k, `${a} × ${k} = ${a * k}`, { unit: "nghìn đồng" }); },
  () => { const x = rnd(1, 9), y = rnd(1, 9); return input(`Có ${x} tờ 2 nghìn đồng và ${y} tờ 5 nghìn đồng. Tổng cộng có bao nhiêu nghìn đồng?`, 2 * x + 5 * y, `2 × ${x} = ${2 * x}; 5 × ${y} = ${5 * y}; cộng lại ${2 * x + 5 * y}`, { unit: "nghìn đồng" }); },
  () => { const a = rnd(2, 5), q = rnd(2, 9); return input(`Một quyển vở giá ${a} nghìn đồng. Có ${a * q} nghìn đồng thì mua được nhiều nhất mấy quyển vở?`, q, `${a * q} : ${a} = ${q}`, { unit: "quyển" }); },
  () => { const a = rnd(2, 9), b = rnd(2, 9), [o] = pick([["quả bí"], ["con cá"], ["gói bánh"]]); return input(`Cân thăng bằng: một đĩa đặt 1 ${o}, đĩa kia đặt quả cân ${a} kg và quả cân ${b} kg. Hỏi 1 ${o} nặng bao nhiêu ki-lô-gam?`, a + b, `${a} + ${b} = ${a + b}`, { unit: "kg" }); },
  () => { const w = rnd(2, 5), k = rnd(2, 6); return input(`Một quả dưa nặng bằng ${k} quả cam, mỗi quả cam nặng ${w} kg. Quả dưa nặng bao nhiêu ki-lô-gam?`, w * k, `${w} × ${k} = ${w * k}`, { unit: "kg" }); },
  () => { const c = rnd(2, 5), k = rnd(2, 8); return input(`Dùng một can ${c} lít múc nước đổ đầy một thùng, múc đúng ${k} lần thì đầy. Thùng đựng được bao nhiêu lít nước?`, c * k, `${c} × ${k} = ${c * k}`, { unit: "lít" }); },
  () => { const c = rnd(2, 5), k = rnd(3, 9); return input(`Thùng đựng ${c * k} lít nước. Dùng can ${c} lít múc đầy thùng thì cần múc mấy lần?`, k, `${c * k} : ${c} = ${k}`, { unit: "lần" }); },
  () => { const a = rnd(2, 4), b = rnd(2, 4); return input(`Bạn có ${a} chiếc áo khác nhau và ${b} chiếc quần khác nhau. Có bao nhiêu cách chọn một bộ gồm một áo và một quần?`, a * b, `${a} × ${b} = ${a * b}`); },
  () => { const n = rnd(3, 6); return input(`Có ${n} bạn, hai bạn bất kì bắt tay nhau đúng một lần. Có tất cả bao nhiêu cái bắt tay?`, n * (n - 1) / 2, `Bạn thứ nhất bắt tay ${n - 1} bạn, bạn thứ hai bắt tay thêm ${n - 2} bạn (không đếm lại), cứ thế đến hết: ${Array.from({ length: n - 1 }, (_, i) => n - 1 - i).join(" + ")} = ${n * (n - 1) / 2}.`); },
  () => {
    const d = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
    return input(`Từ ba chữ số ${d.join(", ")}, lập được bao nhiêu số có hai chữ số khác nhau?`, 6, `Mỗi chữ số làm hàng chục thì hàng đơn vị chọn 1 trong 2 chữ số còn lại. Ba chữ số, mỗi chữ số có 2 số: 2 + 2 + 2 = 6.`);
  },
  () => { const k = rnd(3, 10); return input(`Cắt một sợi dây thành ${k} đoạn bằng nhau thì phải cắt mấy lần?`, k - 1, `Mỗi lần cắt thêm một đoạn: ${k} đoạn cần ${k - 1} lần cắt.`, { unit: "lần" }); },
  () => { const [n1] = two(), a = rnd(2, 8), b = rnd(2, 8); return input(`Trong hàng, ${n1} đứng thứ ${a} tính từ đầu hàng và thứ ${b} tính từ cuối hàng. Hàng có bao nhiêu bạn?`, a + b - 1, `${a} + ${b} − 1 = ${a + b - 1} (vì ${n1} được đếm hai lần).`); },
  () => {
    const [n1, n2] = two(), p = rnd(1, 6), q = rnd(p + 2, 9);
    return input(`Một hàng có ${q + rnd(0, 3)} bạn. ${n1} đứng thứ ${p}, ${n2} đứng thứ ${q} tính từ đầu hàng. Giữa hai bạn có mấy bạn?`, q - p - 1, `${q} − ${p} − 1 = ${q - p - 1}`);
  },
  () => {
    const o = shuffle(names).slice(0, 3), which = pick([0, 1, 2]);
    const st = shuffle([`${o[0]} cao hơn ${o[1]}`, `${o[1]} cao hơn ${o[2]}`]).join(". ");
    return choice(`${st}. Hỏi ${["ai cao nhất", "ai ở giữa về chiều cao", "ai thấp nhất"][which]} trong ba bạn ${o.join(", ")}?`, o[which], o.filter((x) => x !== o[which]),
      `Thứ tự từ cao xuống thấp: ${o.join(" > ")}.`);
  },
]),

] };
})();
