/* Toán lớp 3 – bám chương trình GDPT 2018 (Kết nối tri thức với cuộc sống) */
(function () {
const { rnd, pick, shuffle, fmt, f, choice, input, numChoice, near, names, rep, gcd } = MATH.u;

const N = fmt;
const any = (...fs) => pick(fs)();
const two = () => { const a = pick(names); let b = pick(names); while (b === a) b = pick(names); return [a, b]; };
const three = () => shuffle(names).slice(0, 3);
const wr = (ans, step) => near(ans, 3, { min: 0, step: step || 1 });
// Khi chọn trắc nghiệm thì tự sinh đáp án nhiễu, ngược lại cho học sinh gõ số
const mix = (text, ans, explain, extra, step) =>
  Math.random() < 0.3 ? choice(text, ans, wr(ans, step), explain, extra) : input(text, ans, explain, extra);
const cmp = (x, y) => (x > y ? ">" : x < y ? "<" : "=");
const cmpQ = (L, R, x, y, explain) =>
  choice(`Điền dấu >, <, = thích hợp vào chỗ chấm:\n${L} … ${R}`, cmp(x, y), [">", "<", "="], explain);
const CT = [["hộp", "cái bút chì"], ["túi", "quả cam"], ["bó", "bông hoa"], ["rổ", "quả trứng"], ["đĩa", "cái bánh"],
  ["chuồng", "con thỏ"], ["hàng", "cái ghế"], ["xe", "hành khách"], ["kệ", "quyển truyện"], ["bể", "con cá"]];
const OBJ = ["viên bi", "quyển truyện", "cái kẹo", "quả cam", "bông hoa", "con tem", "tấm thiệp", "chiếc nhãn vở"];
const ITEMS = ["quyển vở", "cái bút", "hộp bánh", "chiếc bút chì", "cái thước", "hộp sữa"];

// Đọc số tiếng Việt (1 đến 100 000)
const ONES = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
const w3 = (n, full) => {
  const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10, p = [];
  if (h > 0 || full) p.push(ONES[h] + " trăm");
  if (t > 1) {
    p.push(ONES[t] + " mươi");
    if (u === 1) p.push("mốt"); else if (u === 5) p.push("lăm"); else if (u > 0) p.push(ONES[u]);
  } else if (t === 1) {
    p.push("mười");
    if (u === 5) p.push("lăm"); else if (u > 0) p.push(ONES[u]);
  } else if (u > 0) {
    if (h > 0 || full) p.push("linh");
    p.push(ONES[u]);
  }
  return p.join(" ");
};
const words = (n) => {
  const th = Math.floor(n / 1000), r = n % 1000;
  let s = "";
  if (th > 0) s = w3(th, false) + " nghìn";
  if (r > 0 || th === 0) s += (s ? " " : "") + w3(r, th > 0);
  return s;
};
const POS = ["đơn vị", "chục", "trăm", "nghìn", "chục nghìn"];

/* ---------- 1. Bảng nhân, bảng chia ---------- */
function tableQ() {
  const a = Math.random() < 0.8 ? rnd(6, 9) : rnd(2, 5);
  const b = rnd(2, 10), p = a * b;
  const [c, item] = pick(CT);
  const [n1] = two();
  return any(
    () => input(`Tính nhẩm: ${a} × ${b} = ?`, p, `${a} × ${b} = ${p}`),
    () => input(`Tính nhẩm: ${b} × ${a} = ?`, p, `${b} × ${a} = ${a} × ${b} = ${p}`),
    () => input(`Tính nhẩm: ${p} : ${a} = ?`, b, `Vì ${a} × ${b} = ${p} nên ${p} : ${a} = ${b}`),
    () => input(`Tính nhẩm: ${p} : ${b} = ?`, a, `Vì ${b} × ${a} = ${p} nên ${p} : ${b} = ${a}`),
    () => input(`Điền số thích hợp: ${a} × □ = ${p}`, b, `${p} : ${a} = ${b}`),
    () => input(`Điền số thích hợp: □ × ${b} = ${p}`, a, `${p} : ${b} = ${a}`),
    () => input(`Điền số thích hợp: □ : ${a} = ${b}`, p, `Số bị chia là ${b} × ${a} = ${p}`),
    () => input(`Mỗi ${c} có ${a} ${item}. ${b} ${c} như vậy có tất cả bao nhiêu ${item}?`, p, `Phép tính: ${a} × ${b} = ${p}`, { unit: item }),
    () => input(`Có ${p} ${item} chia đều vào ${a} ${c}. Mỗi ${c} có bao nhiêu ${item}?`, b, `Phép tính: ${p} : ${a} = ${b}`, { unit: item }),
    () => input(`Có ${p} ${item} xếp vào các ${c}, mỗi ${c} xếp ${a} ${item}. Xếp được mấy ${c}?`, b, `Phép tính: ${p} : ${a} = ${b}`, { unit: c }),
    () => { const d = pick([-a, 0, a, 1, -1]); return cmpQ(`${a} × ${b}`, `${p + d}`, p, p + d, `${a} × ${b} = ${p}`); },
    () => choice(`Phép tính nào có kết quả bằng ${p}?`, `${a} × ${b}`,
      [`${a} × ${b + 1}`, `${a + 1} × ${b}`, `${a} × ${b - 1}`], `${a} × ${b} = ${p}`),
    () => choice(`${n1} nói: "${p} : ${a} = ?". Kết quả đúng là:`, b, wr(b), `Vì ${a} × ${b} = ${p} nên ${p} : ${a} = ${b}`)
  );
}

/* ---------- 3. Gấp, giảm, so sánh số lần ---------- */
function timesQ() {
  const k = rnd(2, 9), a = rnd(3, 99);
  const small = rnd(3, 20), c = rnd(2, 30);
  const [n1, n2] = two();
  const obj = pick(OBJ);
  return any(
    () => mix(`Gấp ${a} lên ${k} lần được số nào?`, a * k, `${a} × ${k} = ${a * k}`),
    () => mix(`Giảm số ${a * k} đi ${k} lần được số nào?`, a, `${a * k} : ${k} = ${a}`),
    () => mix(`Số lớn là ${a * k}, số bé là ${a}. Số lớn gấp mấy lần số bé?`, k, `Số lớn gấp số bé bao nhiêu lần thì lấy số bé nhân với số đó được số lớn: ${a} × ${k} = ${a * k}`),
    () => input(`${n1} có ${a} ${obj}. ${n2} có số ${obj} gấp ${k} lần của ${n1}. ${n2} có bao nhiêu ${obj}?`, a * k, `${a} × ${k} = ${a * k}`, { unit: obj }),
    () => input(`${n1} có ${a * k} ${obj}. Số ${obj} của ${n2} bằng số ${obj} của ${n1} giảm đi ${k} lần. ${n2} có bao nhiêu ${obj}?`, a, `${a * k} : ${k} = ${a}`, { unit: obj }),
    () => input(`${n1} có ${a * k} ${obj}, ${n2} có ${a} ${obj}. Số ${obj} của ${n1} gấp mấy lần số ${obj} của ${n2}?`, k, `Tìm số lần mà ${a} nhân với nó được ${a * k}: ${a} × ${k} = ${a * k} (lần)`, { unit: "lần" }),
    () => choice(`Muốn gấp một số lên ${k} lần, ta làm thế nào?`, `Nhân số đó với ${k}`,
      [`Chia số đó cho ${k}`, `Cộng số đó với ${k}`, `Trừ số đó đi ${k}`], `Gấp lên ${k} lần là lấy số đó nhân với ${k}.`),
    () => choice(`Muốn giảm một số đi ${k} lần, ta làm thế nào?`, `Chia số đó cho ${k}`,
      [`Nhân số đó với ${k}`, `Cộng số đó với ${k}`, `Trừ số đó đi ${k}`], `Giảm đi ${k} lần là lấy số đó chia cho ${k}.`),
    () => mix(`Gấp ${small} lên ${k} lần rồi cộng thêm ${c}. Kết quả là bao nhiêu?`, small * k + c, `${small} × ${k} = ${small * k}; ${small * k} + ${c} = ${small * k + c}`),
    () => mix(`Giảm ${small * k} đi ${k} lần rồi thêm ${c}. Kết quả là bao nhiêu?`, small + c, `${small * k} : ${k} = ${small}; ${small} + ${c} = ${small + c}`),
    () => mix(`Số ${small} gấp lên ${k} lần được số A. Số A hơn số ${small} bao nhiêu đơn vị?`, small * (k - 1), `A = ${small} × ${k} = ${small * k}; ${small * k} − ${small} = ${small * (k - 1)}`),
    () => {
      const t = rnd(4, 12), g = rnd(3, 6);
      return input(`Năm nay con ${t} tuổi, bố có số tuổi gấp ${g} lần tuổi con. Hỏi bố hơn con bao nhiêu tuổi?`, t * (g - 1),
        `Tuổi bố: ${t} × ${g} = ${t * g}; bố hơn con ${t * g} − ${t} = ${t * (g - 1)} (tuổi)`, { unit: "tuổi" });
    },
    () => input(`${n1} có ${small} ${obj}. ${n2} có gấp ${k} lần ${n1}. Cả hai bạn có bao nhiêu ${obj}?`, small * (k + 1), `${n2} có ${small} × ${k} = ${small * k}; cả hai bạn có ${small * k} + ${small} = ${small * (k + 1)}`, { unit: obj }),
    () => { const A = a * k; return choice(`Số ${A} gấp số ${a} mấy lần?`, `${k} lần`, [`${k + 1} lần`, `${k - 1 > 1 ? k - 1 : k + 2} lần`, `${k * 2} lần`], `Vì ${a} × ${k} = ${A} nên ${A} gấp ${a} ${k} lần.`); }
  );
}

/* ---------- 4. Nhân, chia số có nhiều chữ số với số có một chữ số ---------- */
function mulDivQ() {
  // Lời giải nhân tách theo hàng: 47 × 6 = 40 × 6 + 7 × 6
  const mulEx = (a, b) => {
    const s = String(a), parts = [...s].map((c, i) => +c * Math.pow(10, s.length - 1 - i)).filter(Boolean);
    return parts.length < 2 ? `${N(a)} × ${b} = ${N(a * b)}`
      : `${N(a)} × ${b} = ${parts.map((p) => `${N(p)} × ${b}`).join(" + ")} = ${parts.map((p) => N(p * b)).join(" + ")} = ${N(a * b)}`;
  };
  const divEx = (n, d, q) => `${N(n)} : ${d} = ${N(q)}. Thử lại: ${N(q)} × ${d} = ${N(n)}`;
  const b = rnd(2, 9), d = rnd(2, 9);
  const a2 = rnd(11, 99), a3 = rnd(101, 999), a4 = rnd(1000, 9999);
  const q2 = rnd(10, 99), q3 = rnd(100, 999), q4 = rnd(1000, 9999);
  const r = pick([10, 100, 1000]), x = rnd(2, 9) * r;
  const [c, item] = pick(CT);
  const step = pick([1, 10, 100]);
  return any(
    () => mix(`Đặt tính rồi tính: ${a2} × ${b}`, a2 * b, mulEx(a2, b), null, step),
    () => mix(`Tính: ${a3} × ${b}`, a3 * b, mulEx(a3, b), null, step),
    () => mix(`Tính: ${N(a4)} × ${b}`, a4 * b, `${N(a4)} × ${b} = ${N(a4 * b)}`, null, step * 10),
    () => input(`Tính nhẩm: ${N(x)} × ${b}`, x * b, `${x / r} × ${b} = ${x / r * b}, thêm ${String(r).length - 1} chữ số 0: ${N(x * b)}`),
    () => mix(`Tính: ${q2 * d} : ${d}`, q2, divEx(q2 * d, d, q2), null, step),
    () => mix(`Đặt tính rồi tính: ${q3 * d} : ${d}`, q3, divEx(q3 * d, d, q3), null, step),
    () => mix(`Tính: ${N(q4 * d)} : ${d}`, q4, divEx(q4 * d, d, q4), null, step * 10),
    () => input(`Tính nhẩm: ${N(x * b)} : ${b}`, x, `${x * b / r} : ${b} = ${x / r}, thêm chữ số 0: ${N(x)}`),
    () => input(`Điền số thích hợp: ${a3} × □ = ${N(a3 * b)}`, b, `Thử các số từ 2 đến 9: ${a3} × ${b} = ${N(a3 * b)}, nên □ = ${b}`),
    () => input(`Điền số thích hợp: □ × ${b} = ${N(a2 * b)}`, a2, `${N(a2 * b)} : ${b} = ${a2}`),
    () => input(`Điền số thích hợp: □ : ${d} = ${q2}`, q2 * d, `Số bị chia là ${q2} × ${d} = ${q2 * d}`),
    () => input(`Mỗi ${c} có ${a3} ${item}. ${b} ${c} như vậy có tất cả bao nhiêu ${item}?`, a3 * b, `${a3} × ${b} = ${N(a3 * b)}`, { unit: item }),
    () => input(`Có ${N(q3 * d)} ${item} chia đều vào ${d} ${c}. Mỗi ${c} có bao nhiêu ${item}?`, q3, `${N(q3 * d)} : ${d} = ${q3}`, { unit: item }),
    () => input(`Một bao gạo nặng ${a2} kg. ${b} bao gạo như vậy nặng bao nhiêu ki-lô-gam?`, a2 * b, `${a2} × ${b} = ${a2 * b}`, { unit: "kg" }),
    () => input(`Một sợi dây dài ${q3 * d} m được cắt thành ${d} đoạn bằng nhau. Mỗi đoạn dài bao nhiêu mét?`, q3, `${q3 * d} : ${d} = ${q3}`, { unit: "m" }),
    () => { const v = a3 * b, o = pick([-10, 10, 0, 1, -1]); return cmpQ(`${a3} × ${b}`, `${N(v + o)}`, v, v + o, `${a3} × ${b} = ${N(v)}`); }
  );
}

/* ---------- 5. Chia có dư ---------- */
function remQ() {
  const d = rnd(2, 9), q = rnd(3, 99), r = rnd(1, d - 1), n = d * q + r;
  const [c, item] = pick(CT);
  return any(
    () => input(`Thực hiện phép chia ${n} : ${d}. Thương là bao nhiêu?`, q, `${n} : ${d} = ${q} (dư ${r}) vì ${d} × ${q} = ${d * q}, ${n} − ${d * q} = ${r}`),
    () => input(`Thực hiện phép chia ${n} : ${d}. Số dư là bao nhiêu?`, r, `${n} : ${d} = ${q} (dư ${r}) vì ${d} × ${q} = ${d * q}, ${n} − ${d * q} = ${r}`),
    () => input(`Có ${n} ${item} xếp vào các ${c}, mỗi ${c} ${d} ${item}. Xếp được nhiều nhất mấy ${c} đầy?`, q, `${n} : ${d} = ${q} (dư ${r}). Xếp được ${q} ${c}.`, { unit: c }),
    () => input(`Có ${n} ${item} xếp vào các ${c}, mỗi ${c} ${d} ${item}. Sau khi xếp đầy ${q} ${c}, còn thừa mấy ${item}?`, r, `${n} : ${d} = ${q} (dư ${r}). Còn thừa ${r} ${item}.`, { unit: item }),
    () => input(`Điền số thích hợp: ${n} = ${d} × ${q} + □`, r, `${n} − ${d} × ${q} = ${n} − ${d * q} = ${r}`),
    () => input(`Một phép chia có số chia là ${d}, thương là ${q}, số dư là ${r}. Số bị chia là bao nhiêu?`, n, `Số bị chia = ${d} × ${q} + ${r} = ${n}`),
    () => choice(`Khi chia một số cho ${d}, số dư có thể là số nào sau đây?`, r, [d, d + 1, d + 2],
      `Số dư luôn bé hơn số chia. ${r} bé hơn ${d}.`),
    () => input(`Số lớn nhất có thể là số dư của phép chia cho ${d} là số nào?`, d - 1, `Số dư phải bé hơn số chia ${d}, nên lớn nhất là ${d - 1}.`),
    () => input(`Số lớn nhất chia cho ${d} được thương là ${q} (có dư) là số nào?`, d * q + d - 1, `Số dư lớn nhất là ${d - 1}, nên số đó là ${d} × ${q} + ${d - 1} = ${d * q + d - 1}`),
    () => input(`Mỗi xe chở được ${d} người. Có ${n} người cần đi. Cần ít nhất mấy xe để chở hết?`, q + 1, `${n} : ${d} = ${q} (dư ${r}). ${q} xe chở được ${d * q} người, còn ${r} người nữa cần thêm 1 xe. Vậy cần ${q + 1} xe.`, { unit: "xe" }),
    () => {
      const set = new Set();
      while (set.size < 3) { const dd = rnd(2, 9); set.add(`${dd * rnd(3, 60)} : ${dd}`); }
      return choice("Phép chia nào sau đây là phép chia có dư?", `${n} : ${d}`, [...set],
        `${n} : ${d} = ${q} (dư ${r}) nên đây là phép chia có dư; các phép còn lại chia hết.`);
    }
  );
}

/* ---------- 6. Biểu thức ---------- */
// Mỗi hàm trả về [biểu thức, giá trị, lời giải]
const EXPRS = [
  () => { const a = rnd(5, 80), b = rnd(2, 9), c = rnd(2, 9); return [`${a} + ${b} × ${c}`, a + b * c, `Nhân trước: ${b} × ${c} = ${b * c}; rồi cộng: ${a} + ${b * c} = ${a + b * c}`]; },
  () => { const b = rnd(2, 9), c = rnd(2, 9), a = b * c + rnd(1, 60); return [`${a} − ${b} × ${c}`, a - b * c, `Nhân trước: ${b} × ${c} = ${b * c}; rồi trừ: ${a} − ${b * c} = ${a - b * c}`]; },
  () => { const a = rnd(5, 80), b = rnd(2, 9), c = rnd(2, 9); return [`${b} × ${c} + ${a}`, a + b * c, `Nhân trước: ${b} × ${c} = ${b * c}; rồi cộng: ${b * c} + ${a} = ${a + b * c}`]; },
  () => { const d = rnd(2, 9), q = rnd(2, 12), a = rnd(5, 60); return [`${d * q} : ${d} + ${a}`, q + a, `Chia trước: ${d * q} : ${d} = ${q}; rồi cộng: ${q} + ${a} = ${q + a}`]; },
  () => { const d = rnd(2, 9), q = rnd(2, 12), a = q + rnd(1, 60); return [`${a} − ${d * q} : ${d}`, a - q, `Chia trước: ${d * q} : ${d} = ${q}; rồi trừ: ${a} − ${q} = ${a - q}`]; },
  () => { const a = rnd(10, 90), b = rnd(10, 90), c = rnd(1, a + b - 1); return [`${a} + ${b} − ${c}`, a + b - c, `Tính từ trái sang phải: ${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}`]; },
  () => { const b = rnd(10, 60), a = b + rnd(1, 60), c = rnd(5, 70); return [`${a} − ${b} + ${c}`, a - b + c, `Tính từ trái sang phải: ${a} − ${b} = ${a - b}; ${a - b} + ${c} = ${a - b + c}`]; },
  () => { const d = rnd(2, 9), q = rnd(2, 12), m = rnd(2, 9); return [`${d * q} : ${d} × ${m}`, q * m, `Tính từ trái sang phải: ${d * q} : ${d} = ${q}; ${q} × ${m} = ${q * m}`]; },
  () => { const c = rnd(2, 9), m = rnd(2, 9), b = rnd(2, 9); return [`${c * m} × ${b} : ${c}`, m * b, `Tính từ trái sang phải: ${c * m} × ${b} = ${c * m * b}; ${c * m * b} : ${c} = ${m * b}`]; },
  () => { const a = rnd(5, 60), b = rnd(5, 60), c = rnd(2, 9); return [`(${a} + ${b}) × ${c}`, (a + b) * c, `Trong ngoặc trước: ${a} + ${b} = ${a + b}; rồi nhân: ${a + b} × ${c} = ${(a + b) * c}`]; },
  () => { const b = rnd(5, 60), a = b + rnd(1, 60), c = rnd(2, 9); return [`(${a} − ${b}) × ${c}`, (a - b) * c, `Trong ngoặc trước: ${a} − ${b} = ${a - b}; rồi nhân: ${a - b} × ${c} = ${(a - b) * c}`]; },
  () => { const c = rnd(2, 9), k = rnd(2, 15), s = c * k, a = rnd(1, s - 1); return [`(${a} + ${s - a}) : ${c}`, k, `Trong ngoặc trước: ${a} + ${s - a} = ${s}; rồi chia: ${s} : ${c} = ${k}`]; },
  () => { const a = rnd(2, 9), b = rnd(5, 40), c = rnd(5, 40); return [`${a} × (${b} + ${c})`, a * (b + c), `Trong ngoặc trước: ${b} + ${c} = ${b + c}; rồi nhân: ${a} × ${b + c} = ${a * (b + c)}`]; },
  () => { const a = rnd(2, 9), c = rnd(5, 40), b = c + rnd(1, 40); return [`${a} × (${b} − ${c})`, a * (b - c), `Trong ngoặc trước: ${b} − ${c} = ${b - c}; rồi nhân: ${a} × ${b - c} = ${a * (b - c)}`]; },
  () => { const b = rnd(5, 60), c = rnd(5, 60), a = b + c + rnd(1, 80); return [`${a} − (${b} + ${c})`, a - b - c, `Trong ngoặc trước: ${b} + ${c} = ${b + c}; rồi trừ: ${a} − ${b + c} = ${a - b - c}`]; },
  () => { const m = rnd(2, 6), n = rnd(2, 6), q = rnd(2, 9); return [`${(m + n) * q} : (${m} + ${n})`, q, `Trong ngoặc trước: ${m} + ${n} = ${m + n}; rồi chia: ${(m + n) * q} : ${m + n} = ${q}`]; },
  () => { const a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9), d = rnd(2, 9); return [`${a} × ${b} + ${c} × ${d}`, a * b + c * d, `${a} × ${b} = ${a * b}; ${c} × ${d} = ${c * d}; ${a * b} + ${c * d} = ${a * b + c * d}`]; }
];
function exprQ() {
  const e = pick(EXPRS)();
  const [ex, v, why] = e;
  return any(
    () => mix(`Tính giá trị của biểu thức: ${ex}`, v, why, null, pick([1, 10])),
    () => mix(`Tính giá trị của biểu thức: ${ex}`, v, why, null, pick([1, 10])),
    () => mix(`Tính giá trị của biểu thức: ${ex}`, v, why, null, pick([1, 10])),
    () => { const o = pick([-3, -1, 0, 1, 5]); return cmpQ(ex, `${v + o}`, v, v + o, why); },
    () => {
      const a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9);
      const w = pick([
        [`${a} + ${b} × ${c}`, "phép nhân", `${b} × ${c}`, "phép cộng", `${a} + ${b}`],
        [`${a * c} − ${b} × ${c}`, "phép nhân", `${b} × ${c}`, "phép trừ", `${a * c} − ${b}`],
        [`${b * c} : ${c} + ${a}`, "phép chia", `${b * c} : ${c}`, "phép cộng", `${c} + ${a}`],
        [`(${a} + ${b}) × ${c}`, "phép cộng trong ngoặc", `${a} + ${b}`, "phép nhân", `${b} × ${c}`]
      ]);
      return choice(`Khi tính giá trị của biểu thức ${w[0]}, ta phải thực hiện phép tính nào trước?`, w[1],
        [w[3]].concat(w[1] === "phép nhân" ? ["phép chia"] : []), `Biểu thức có ngoặc thì tính trong ngoặc trước; không có ngoặc thì nhân, chia trước, cộng, trừ sau.`);
    },
    () => {
      const a = rnd(5, 30), b = rnd(2, 9), c = rnd(2, 9);
      return cmpQ(`(${a} + ${b}) × ${c}`, `${a} + ${b} × ${c}`, (a + b) * c, a + b * c, `(${a} + ${b}) × ${c} = ${(a + b) * c}; ${a} + ${b} × ${c} = ${a + b * c}`);
    },
    () => {
      let a, b, c;
      do { a = rnd(2, 12); b = rnd(2, 9); c = rnd(2, 9); } while (a === c || b === c || b === 2 && c === 2);
      return choice(`Mai có ${a} cái kẹo. Mẹ cho thêm ${b} gói kẹo, mỗi gói ${c} cái. Biểu thức nào cho biết số kẹo Mai có tất cả?`,
        `${a} + ${b} × ${c}`, [`(${a} + ${b}) × ${c}`, `${a} × ${b} + ${c}`, `${a} + ${b} + ${c}`],
        `Số kẹo trong các gói là ${b} × ${c}; cộng với ${a} cái kẹo ban đầu: ${a} + ${b} × ${c}.`);
    }
  );
}

/* ---------- 7. Các số đến 100 000 ---------- */
const rn = () => any(() => rnd(1000, 9999), () => rnd(1000, 9999), () => rnd(10000, 99999));
function numQ() {
  const n = rn();
  const s = String(n), len = s.length;
  return any(
    () => choice(`Số ${N(n)} đọc là:`, words(n),
      near(n, 3, { min: 1000, max: 99999, step: pick([1, 10, 100, 1000]) }).map(words), `Số ${N(n)} đọc là: ${words(n)}.`),
    () => input(`Viết số: "${words(n)}".`, n, `"${words(n)}" viết là ${N(n)}.`),
    () => {
      const o = pick([-1, 1]) * rnd(1, 999), m = Math.random() < 0.15 ? n : n + o;
      return cmpQ(N(n), N(m), n, m, `So sánh từng hàng từ trái sang phải: ${N(n)} ${cmp(n, m)} ${N(m)}.`);
    },
    () => {
      const set = new Set([n]);
      while (set.size < 4) { const m = n + pick([-1, 1]) * rnd(1, 3000); if (m >= 1000 && m < 100000) set.add(m); }
      const arr = [...set], big = Math.random() < 0.5, ans = big ? Math.max(...arr) : Math.min(...arr);
      return choice(`Trong các số ${arr.map(N).join("; ")}, số ${big ? "lớn" : "bé"} nhất là:`, ans, arr.filter((x) => x !== ans),
        `So sánh các số từ hàng cao nhất; số ${big ? "lớn" : "bé"} nhất là ${N(ans)}.`);
    },
    () => {
      const k = rnd(0, len - 1), parts = [];
      for (let i = len - 1; i >= 0; i--) parts.push(i === k ? "□" : s[len - 1 - i]);
      const txt = parts.map((p, i) => `${p} ${POS[len - 1 - i]}`).join(", ");
      return input(`Số ${N(n)} gồm: ${txt}. Số thích hợp điền vào □ là?`, s[len - 1 - k], `Số ${N(n)} có chữ số ở hàng ${POS[k]} là ${s[len - 1 - k]}.`);
    },
    () => { const k = rnd(0, len - 1); return input(`Trong số ${N(n)}, chữ số ở hàng ${POS[k]} là chữ số nào?`, s[len - 1 - k], `Đọc từ phải sang trái: đơn vị, chục, trăm, nghìn, chục nghìn.`); },
    () => {
      const k = rnd(0, len - 1);
      const dg = +s[len - 1 - k];
      if (dg === 0) return input(`Số liền sau của số ${N(n)} là số nào?`, n + 1, `${N(n)} + 1 = ${N(n + 1)}`);
      return input(`Trong số ${N(n)}, chữ số ${dg} ở hàng ${POS[k]} có giá trị là bao nhiêu?`, dg * Math.pow(10, k), `Chữ số ${dg} ở hàng ${POS[k]} nên có giá trị ${dg} × ${N(Math.pow(10, k))} = ${N(dg * Math.pow(10, k))}.`);
    },
    () => Math.random() < 0.5
      ? input(`Số liền trước của số ${N(n)} là số nào?`, n - 1, `${N(n)} − 1 = ${N(n - 1)}`)
      : input(`Số liền sau của số ${N(n)} là số nào?`, n + 1, `${N(n)} + 1 = ${N(n + 1)}`),
    () => {
      const lv = rnd(1, len === 5 ? 4 : 3), m = Math.pow(10, lv), ans = Math.floor((n + m / 2) / m) * m;
      const hang = POS[lv];
      const dg = +s[len - lv];
      return input(`Làm tròn số ${N(n)} đến hàng ${hang}.`, ans,
        `Nhìn chữ số hàng ${POS[lv - 1]} là ${dg}; ${dg >= 5 ? "từ 5 trở lên nên làm tròn lên" : "bé hơn 5 nên làm tròn xuống"}. Kết quả: ${N(ans)}.`);
    },
    () => {
      const lv = rnd(2, 3), m = Math.pow(10, lv), T = rnd(2, 98) * m, h = m / 2;
      const ok = T + rnd(-(h - 1), h - 1);
      const w = [T + rnd(h + 1, m - 1), T - rnd(h + 1, m - 1), T + rnd(m + 1, m + h)];
      return choice(`Số nào sau đây khi làm tròn đến hàng ${POS[lv]} thì được ${N(T)}?`, ok, w,
        `${N(ok)} làm tròn đến hàng ${POS[lv]} được ${N(T)}.`);
    },
    () => {
      const d = pick([10, 100, 1000]), a = rnd(1, 80) * d, t = [a, a + d, a + 2 * d, a + 3 * d];
      return input(`Tìm số thích hợp: ${t.map(N).join("; ")}; □`, a + 4 * d, `Mỗi số hơn số liền trước ${N(d)} đơn vị. Số cần tìm: ${N(a + 3 * d)} + ${N(d)} = ${N(a + 4 * d)}.`);
    },
    () => {
      const ds = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
      const desc = [...ds].sort((x, y) => y - x), asc = [...ds].sort((x, y) => x - y);
      if (asc[0] === 0) { asc[0] = asc[1]; asc[1] = 0; }
      const big = Math.random() < 0.5;
      return input(`Từ bốn chữ số ${ds.join(", ")} (mỗi chữ số dùng đúng một lần), lập được số có bốn chữ số ${big ? "lớn" : "bé"} nhất là số nào?`,
        +(big ? desc : asc).join(""), big ? "Xếp các chữ số từ lớn đến bé." : "Chọn chữ số hàng nghìn bé nhất nhưng khác 0, các hàng còn lại xếp từ bé đến lớn.");
    },
    () => {
      const t = pick([
        ["Số lớn nhất có bốn chữ số là:", 9999, [10000, 999, 9990], "Mỗi chữ số lớn nhất là 9, số có bốn chữ số nên viết bốn chữ số 9."],
        ["Số bé nhất có bốn chữ số là:", 1000, [999, 100, 1010], "Chữ số hàng nghìn bé nhất (khác 0) là 1, các hàng còn lại là 0."],
        ["Số lớn nhất có năm chữ số là:", 99999, [100000, 9999, 99990], "Mỗi chữ số lớn nhất là 9, số có năm chữ số nên viết năm chữ số 9."],
        ["Số bé nhất có năm chữ số là:", 10000, [9999, 1000, 10001], "Chữ số hàng chục nghìn bé nhất (khác 0) là 1, các hàng còn lại là 0."],
        ["Số tròn nghìn lớn nhất có bốn chữ số là:", 9000, [9999, 9900, 10000], "Số tròn nghìn có ba chữ số 0 ở cuối; chữ số hàng nghìn lớn nhất là 9."]
      ]);
      return choice(t[0], t[1], t[2], t[3]);
    }
  );
}

/* ---------- 8. Cộng, trừ trong phạm vi 10 000 và 100 000 ---------- */
function addSubQ() {
  const lim = pick([10000, 100000]);
  const a = rnd(lim / 10, lim * 0.8), b = rnd(lim / 20, lim - a - 1), s = a + b;
  const big = rnd(lim / 5, lim - 1), sm = rnd(lim / 20, big - 1), d = big - sm;
  const x = rnd(1, 9) * pick([100, 1000]), y = rnd(1, 9) * pick([100, 1000]);
  const [n1] = two();
  return any(
    () => mix(`Đặt tính rồi tính: ${N(a)} + ${N(b)}`, s, `${N(a)} + ${N(b)} = ${N(s)}`, null, pick([1, 10, 100, 1000])),
    () => mix(`Đặt tính rồi tính: ${N(big)} − ${N(sm)}`, d, `${N(big)} − ${N(sm)} = ${N(d)}`, null, pick([1, 10, 100, 1000])),
    () => input(`Tính: ${N(a)} + ${N(b)}`, s, `${N(a)} + ${N(b)} = ${N(s)}`),
    () => input(`Tính: ${N(big)} − ${N(sm)}`, d, `${N(big)} − ${N(sm)} = ${N(d)}`),
    () => input(`Tính nhẩm: ${N(x)} + ${N(y)}`, x + y, `${x / 100} trăm + ${y / 100} trăm = ${(x + y) / 100} trăm, tức là ${N(x + y)}`),
    () => input(`Tính nhẩm: ${N(x + y)} − ${N(y)}`, x, `${(x + y) / 100} trăm − ${y / 100} trăm = ${x / 100} trăm, tức là ${N(x)}`),
    () => input(`Điền số thích hợp: ${N(a)} + □ = ${N(s)}`, b, `Số hạng chưa biết: ${N(s)} − ${N(a)} = ${N(b)}`),
    () => input(`Điền số thích hợp: □ + ${N(b)} = ${N(s)}`, a, `Số hạng chưa biết: ${N(s)} − ${N(b)} = ${N(a)}`),
    () => input(`Điền số thích hợp: □ − ${N(sm)} = ${N(d)}`, big, `Số bị trừ: ${N(d)} + ${N(sm)} = ${N(big)}`),
    () => input(`Điền số thích hợp: ${N(big)} − □ = ${N(d)}`, sm, `Số trừ: ${N(big)} − ${N(d)} = ${N(sm)}`),
    () => { const o = pick([-100, 0, 100, -1, 1]); return cmpQ(`${N(a)} + ${N(b)}`, N(s + o), s, s + o, `${N(a)} + ${N(b)} = ${N(s)}`); },
    () => { const c = rnd(1, s - 1); return input(`Tính: ${N(a)} + ${N(b)} − ${N(c)}`, s - c, `${N(a)} + ${N(b)} = ${N(s)}; ${N(s)} − ${N(c)} = ${N(s - c)}`); },
    () => input(`Ngày thứ nhất cửa hàng bán được ${N(a)} kg gạo, ngày thứ hai bán được ${N(b)} kg gạo. Cả hai ngày bán được bao nhiêu ki-lô-gam gạo?`, s, `${N(a)} + ${N(b)} = ${N(s)}`, { unit: "kg" }),
    () => input(`Một trường có ${N(big)} học sinh, trong đó có ${N(sm)} học sinh nữ. Hỏi trường đó có bao nhiêu học sinh nam?`, d, `${N(big)} − ${N(sm)} = ${N(d)}`, { unit: "học sinh" }),
    () => input(`Quãng đường từ nhà ${n1} đến nhà ông bà dài ${N(big)} m. ${n1} đã đi được ${N(sm)} m. Còn phải đi bao nhiêu mét nữa?`, d, `${N(big)} − ${N(sm)} = ${N(d)}`, { unit: "m" }),
    () => input(`Thư viện có ${N(a)} quyển sách, mới mua thêm ${N(b)} quyển. Hỏi thư viện có tất cả bao nhiêu quyển sách?`, s, `${N(a)} + ${N(b)} = ${N(s)}`, { unit: "quyển" }),
    () => input(`Xã A có ${N(big)} người, xã B có ít hơn xã A ${N(sm)} người. Hỏi xã B có bao nhiêu người?`, d, `${N(big)} − ${N(sm)} = ${N(d)}`, { unit: "người" })
  );
}

/* ---------- 9. Đơn vị đo và tiền Việt Nam ---------- */
const U2 = [["m", "dm", 10], ["dm", "cm", 10], ["m", "cm", 100], ["cm", "mm", 10], ["km", "m", 1000], ["m", "mm", 1000], ["kg", "g", 1000], ["l", "ml", 1000]];
const UNIT_FACTS = [
  ["Chiều dài cái bút chì khoảng 15 …", "cm", ["mm", "dm", "m", "km"]],
  ["Quãng đường từ Hà Nội đến Hải Phòng dài khoảng 120 …", "km", ["mm", "cm", "dm", "m"]],
  ["Chiều cao của cột cờ ở sân trường khoảng 8 …", "m", ["mm", "cm", "km"]],
  ["Độ dày của một chiếc thẻ học sinh khoảng 1 …", "mm", ["dm", "m", "km"]],
  ["Một bạn học sinh lớp 3 cân nặng khoảng 30 …", "kg", ["g", "ml", "l"]],
  ["Một quả trứng gà nặng khoảng 50 …", "g", ["kg", "l", "ml"]],
  ["Một chai nước suối nhỏ chứa khoảng 500 …", "ml", ["l", "kg", "g"]],
  ["Một thùng nước lớn chứa khoảng 20 …", "l", ["ml", "kg", "g"]],
  ["Nhiệt độ trong phòng học khoảng 28 …", "°C", ["kg", "cm", "ml"]],
  ["Bề rộng của quyển vở khoảng 17 …", "cm", ["mm", "m", "km"]],
  ["Một con cá chép nặng khoảng 2 …", "kg", ["g", "ml", "km"]]
];
const DEN = [1000, 2000, 5000, 10000, 20000, 50000];
function unitQ() {
  const [B, S, k] = pick(U2);
  const xx = rnd(2, k >= 1000 ? 20 : 30), y = rnd(1, 9), z = rnd(1, 99);
  const [n1] = two();
  const money = () => {
    const [a, b, c] = shuffle(DEN).slice(0, 3).sort((p, q) => q - p);
    const na = rnd(1, 4), nb = rnd(1, 4), nc = rnd(1, 4);
    return input(`Có ${na} tờ ${N(a)} đồng, ${nb} tờ ${N(b)} đồng và ${nc} tờ ${N(c)} đồng. Tất cả có bao nhiêu đồng?`,
      na * a + nb * b + nc * c, `${na} × ${N(a)} + ${nb} × ${N(b)} + ${nc} × ${N(c)} = ${N(na * a + nb * b + nc * c)}`, { unit: "đồng" });
  };
  return any(
    () => input(`Điền số thích hợp: ${xx} ${B} = … ${S}`, xx * k, `1 ${B} = ${N(k)} ${S} nên ${xx} ${B} = ${N(xx * k)} ${S}`),
    () => input(`Điền số thích hợp: ${N(xx * k)} ${S} = … ${B}`, xx, `1 ${B} = ${N(k)} ${S} nên ${N(xx * k)} ${S} = ${xx} ${B}`),
    () => mix(`Điền số thích hợp: ${xx} m ${z} cm = … cm`, xx * 100 + z, `${xx} m = ${xx * 100} cm; ${xx * 100} + ${z} = ${xx * 100 + z}`, null, 10),
    () => input(`Điền số thích hợp: ${xx} dm ${y} cm = … cm`, xx * 10 + y, `${xx} dm = ${xx * 10} cm; ${xx * 10} + ${y} = ${xx * 10 + y}`),
    () => input(`Điền số thích hợp: ${y} km ${z * 10} m = … m`, y * 1000 + z * 10, `${y} km = ${N(y * 1000)} m; ${N(y * 1000)} + ${z * 10} = ${N(y * 1000 + z * 10)}`),
    () => input(`Điền số thích hợp: ${xx} kg ${z * 5} g = … g`, xx * 1000 + z * 5, `${xx} kg = ${N(xx * 1000)} g; ${N(xx * 1000)} + ${z * 5} = ${N(xx * 1000 + z * 5)}`),
    () => input(`Điền số thích hợp: ${y} l ${z * 5} ml = … ml`, y * 1000 + z * 5, `${y} l = ${N(y * 1000)} ml; ${N(y * 1000)} + ${z * 5} = ${N(y * 1000 + z * 5)}`),
    () => { const o = pick([-1, 0, 1]) * pick([1, 5]); return cmpQ(`${xx} ${B}`, `${N(xx * k + o)} ${S}`, xx * k, xx * k + o, `${xx} ${B} = ${N(xx * k)} ${S}`); },
    () => { const [g, h] = pick([[1, 2], [2, 3], [1, 3], [2, 1], [3, 2]]); const A = xx * 100 + g * 7, Bv = xx * 100 + h * 7; return cmpQ(`${A} cm`, `${xx} m ${h * 7} cm`, A, Bv, `Đổi ra xăng-ti-mét: ${xx} m ${h * 7} cm = ${Bv} cm.`); },
    () => { const u = pick(UNIT_FACTS); return choice(`Chọn đơn vị đo thích hợp:\n${u[0]}`, u[1], u[2], `Đơn vị thích hợp là ${u[1]}.`); },
    () => input(`Một cuộn dây dài ${xx} m. ${n1} cắt đi ${z} cm. Hỏi sau khi cắt, đoạn dây còn lại dài bao nhiêu xăng-ti-mét?`, xx * 100 - z, `${xx} m = ${xx * 100} cm; ${xx * 100} − ${z} = ${xx * 100 - z}`, { unit: "cm" }),
    () => { const p = rnd(1, 5), q = rnd(1, 9); return input(`Quả dưa hấu nặng ${p} kg ${q * 100} g. Hỏi quả dưa nặng bao nhiêu gam?`, p * 1000 + q * 100, `${p} kg = ${N(p * 1000)} g; ${N(p * 1000)} + ${q * 100} = ${N(p * 1000 + q * 100)}`, { unit: "g" }); },
    () => { const m = rnd(2, 9) * 100, c = rnd(2, 9); return input(`Mỗi chai nước chứa ${m} ml. ${c} chai như vậy chứa bao nhiêu mi-li-lít?`, m * c, `${m} × ${c} = ${N(m * c)}`, { unit: "ml" }); },
    () => { const a = rnd(5, 20), b = rnd(1, a - 1); return input(`Thùng có ${a} l nước, rót ra ${b} l. Thùng còn bao nhiêu lít nước?`, a - b, `${a} − ${b} = ${a - b}`, { unit: "l" }); },
    () => { const t = rnd(18, 32), d = rnd(2, 8); return input(`Buổi sáng nhiệt độ là ${t} °C, đến trưa nhiệt độ tăng thêm ${d} °C. Nhiệt độ buổi trưa là bao nhiêu độ?`, t + d, `${t} + ${d} = ${t + d}`, { unit: "°C" }); },
    () => { const t = rnd(15, 25), d = rnd(3, 10); return input(`Nhiệt độ buổi trưa là ${t + d} °C, buổi tối là ${t} °C. Buổi trưa nóng hơn buổi tối bao nhiêu độ?`, d, `${t + d} − ${t} = ${d}`, { unit: "°C" }); },
    () => { const t = pick([["Nước đá bắt đầu tan ở", 0, [10, 20, 100]], ["Nước sôi ở", 100, [0, 50, 90]], ["Nhiệt độ cơ thể người khoẻ mạnh khoảng", 37, [27, 47, 57]]]); return choice(`${t[0]} … °C. Số thích hợp là:`, t[1], t[2], "Nước đá tan ở 0 °C, nước sôi ở 100 °C, người khoẻ mạnh khoảng 37 °C."); },
    money,
    () => {
      const p = rnd(2, 15) * 1000, q = rnd(2, 5), tot = p * q, pay = pick([20000, 50000, 100000].filter((v) => v > tot).concat([200000]));
      const it = pick(ITEMS);
      return input(`${n1} mua ${q} ${it} giá ${N(p)} đồng một cái, đưa cô bán hàng ${N(pay)} đồng. Cô bán hàng trả lại bao nhiêu đồng?`, pay - tot, `Tiền mua: ${N(p)} × ${q} = ${N(tot)} đồng; tiền trả lại: ${N(pay)} − ${N(tot)} = ${N(pay - tot)} đồng`, { unit: "đồng" });
    },
    () => {
      const [d, D] = pick([[2000, 10000], [5000, 20000], [10000, 50000], [5000, 50000], [1000, 5000], [2000, 20000], [20000, 100000], [10000, 100000]]);
      return input(`Cần mấy tờ ${N(d)} đồng để đổi được một tờ ${N(D)} đồng?`, D / d, `${N(d)} × ${D / d} = ${N(D)}`, { unit: "tờ" });
    },
    () => {
      const p = rnd(3, 9) * 1000, m = rnd(3, 9) * 10000, cnt = Math.floor(m / p);
      return input(`${n1} có ${N(m)} đồng, muốn mua bút giá ${N(p)} đồng một cái. ${n1} mua được nhiều nhất mấy cái bút?`, cnt, `${m / 1000} nghìn đồng : ${p / 1000} nghìn đồng = ${cnt}${m - cnt * p ? ` (dư ${m / 1000 - cnt * p / 1000} nghìn đồng)` : ""}, nên mua được nhiều nhất ${cnt} cái.`, { unit: "cái" });
    },
    () => {
      const p1 = rnd(2, 9) * 1000, p2 = rnd(2, 9) * 1000, m = pick([20000, 50000]);
      return input(`${n1} có ${N(m)} đồng, mua một quyển vở giá ${N(p1)} đồng và một cái thước giá ${N(p2)} đồng. ${n1} còn lại bao nhiêu đồng?`, m - p1 - p2, `Tiền đã mua: ${N(p1)} + ${N(p2)} = ${N(p1 + p2)}; còn lại: ${N(m)} − ${N(p1 + p2)} = ${N(m - p1 - p2)} đồng`, { unit: "đồng" });
    }
  );
}

/* ---------- 10. Chu vi, diện tích hình chữ nhật và hình vuông ---------- */
function areaQ() {
  const u = pick(["cm", "dm", "m"]), u2 = u + "²";
  const a = rnd(4, 30), b = rnd(2, Math.min(9, a - 1)), s = rnd(2, 10);
  const r = rnd(2, 9), c = rnd(3, 12);
  const P = (a + b) * 2;
  return any(
    () => input(`Hình chữ nhật có chiều dài ${a} ${u}, chiều rộng ${b} ${u}. Tính chu vi hình chữ nhật.`, P, `(${a} + ${b}) × 2 = ${P} (${u})`, { unit: u }),
    () => input(`Hình vuông có cạnh dài ${s} ${u}. Tính chu vi hình vuông.`, s * 4, `${s} × 4 = ${s * 4} (${u})`, { unit: u }),
    () => input(`Hình chữ nhật có chiều dài ${a} ${u}, chiều rộng ${b} ${u}. Tính diện tích hình chữ nhật.`, a * b, `${a} × ${b} = ${a * b} (${u2})`, { unit: u2 }),
    () => input(`Hình vuông có cạnh dài ${s} ${u}. Tính diện tích hình vuông.`, s * s, `${s} × ${s} = ${s * s} (${u2})`, { unit: u2 }),
    () => input(`Hình vuông có chu vi ${s * 4} ${u}. Cạnh của hình vuông dài bao nhiêu ${u}?`, s, `${s * 4} : 4 = ${s} (${u})`, { unit: u }),
    () => input(`Hình chữ nhật có chu vi ${P} ${u}, chiều dài ${a} ${u}. Chiều rộng hình chữ nhật dài bao nhiêu ${u}?`, b, `Nửa chu vi: ${P} : 2 = ${a + b}; chiều rộng: ${a + b} − ${a} = ${b} (${u})`, { unit: u }),
    () => input(`Hình chữ nhật có diện tích ${a * b} ${u2}, chiều rộng ${b} ${u}. Chiều dài hình chữ nhật dài bao nhiêu ${u}?`, a, `Diện tích = chiều dài × chiều rộng nên chiều dài = diện tích : chiều rộng: ${a * b} : ${b} = ${a} (${u})`, { unit: u }),
    () => input(`Hình chữ nhật gồm ${r} hàng, mỗi hàng có ${c} ô vuông, mỗi ô vuông có diện tích 1 cm². Diện tích hình chữ nhật là bao nhiêu xăng-ti-mét vuông?`, r * c, `${r} × ${c} = ${r * c} (cm²)`, { unit: "cm²" }),
    () => input(`Mảnh vườn hình chữ nhật dài ${a} m, rộng ${b} m. Người ta rào xung quanh mảnh vườn. Hàng rào dài bao nhiêu mét?`, P, `Chu vi mảnh vườn: (${a} + ${b}) × 2 = ${P} (m)`, { unit: "m" }),
    () => input(`Nền phòng học hình chữ nhật dài ${a} m, rộng ${b} m. Diện tích nền phòng học là bao nhiêu mét vuông?`, a * b, `${a} × ${b} = ${a * b} (m²)`, { unit: "m²" }),
    () => input(`${pick(names)} chạy một vòng quanh sân hình vuông có cạnh ${s} m. Bạn đã chạy bao nhiêu mét?`, s * 4, `Chu vi sân: ${s} × 4 = ${s * 4} (m)`, { unit: "m" }),
    () => input(`Một tấm bìa hình vuông có cạnh ${s} dm. Diện tích tấm bìa là bao nhiêu đề-xi-mét vuông?`, s * s, `${s} × ${s} = ${s * s} (dm²)`, { unit: "dm²" }),
    () => choice(`Hình chữ nhật có chiều dài ${a} ${u}, chiều rộng ${b} ${u}. Cách tính chu vi đúng là:`, `Lấy ${a} cộng ${b} rồi nhân với 2`,
      [`Lấy ${a} nhân với ${b}`, `Lấy ${a} cộng ${b}`, `Lấy ${a} nhân ${b} rồi nhân với 2`], `Chu vi hình chữ nhật = (chiều dài + chiều rộng) × 2.`),
    () => choice(`Diện tích hình chữ nhật có chiều dài ${a} ${u}, chiều rộng ${b} ${u} viết đúng là:`, `${a * b} ${u2}`,
      [`${a * b} ${u}`, `${P} ${u2}`, `${P} ${u}`], `Diện tích = ${a} × ${b} = ${a * b}, đơn vị là ${u2}.`),
    () => {
      const x = rnd(4, 30), y = rnd(3, 30);
      const p1 = (x + y) * 2, p2 = s * 4;
      return choice(`Hình chữ nhật có chiều dài ${x} cm, chiều rộng ${y} cm và hình vuông có cạnh ${s} cm. Hình nào có chu vi lớn hơn?`,
        p1 > p2 ? "Hình chữ nhật" : p1 < p2 ? "Hình vuông" : "Hai hình có chu vi bằng nhau", ["Hình chữ nhật", "Hình vuông", "Hai hình có chu vi bằng nhau"],
        `Chu vi hình chữ nhật: (${x} + ${y}) × 2 = ${p1} cm; chu vi hình vuông: ${s} × 4 = ${p2} cm.`);
    }
  );
}

/* ---------- 11. Góc, hình tròn, hình khối ---------- */
function geoQ() {
  const r = rnd(2, 25), x = rnd(2, 40), h = rnd(1, 12);
  const L = pick([["A", "B", "M"], ["C", "D", "I"], ["E", "G", "O"], ["P", "Q", "N"]]);
  const sh = pick([["hình chữ nhật", 4], ["hình vuông", 4], ["tam giác vuông", 1]]);
  const kh = pick(["khối lập phương", "khối hộp chữ nhật"]), kp = pick([["mặt", 6], ["đỉnh", 8], ["cạnh", 12]]);
  return any(
    () => input(`Hình tròn tâm O có bán kính ${r} cm. Đường kính của hình tròn dài bao nhiêu xăng-ti-mét?`, r * 2, `Đường kính gấp 2 lần bán kính: ${r} × 2 = ${r * 2} (cm)`, { unit: "cm" }),
    () => input(`Hình tròn tâm O có đường kính ${r * 2} cm. Bán kính của hình tròn dài bao nhiêu xăng-ti-mét?`, r, `Bán kính bằng một nửa đường kính: ${r * 2} : 2 = ${r} (cm)`, { unit: "cm" }),
    () => input(`Bạn Lan dùng com-pa vẽ hình tròn. Khoảng cách giữa hai đầu com-pa là ${r} cm. Đường kính hình tròn vẽ được dài bao nhiêu xăng-ti-mét?`, r * 2, `Khoảng cách giữa hai đầu com-pa là bán kính; đường kính = ${r} × 2 = ${r * 2} (cm)`, { unit: "cm" }),
    () => input(`Đoạn thẳng AB là đường kính của hình tròn tâm O, AB = ${r * 2} cm. Độ dài đoạn thẳng OA là bao nhiêu xăng-ti-mét?`, r, `O là tâm nên OA là bán kính: ${r * 2} : 2 = ${r} (cm)`, { unit: "cm" }),
    () => choice(`Trong hình tròn, đoạn thẳng nối tâm với một điểm trên đường tròn gọi là gì?`, "Bán kính", ["Đường kính", "Tâm", "Cạnh"], "Đoạn thẳng nối tâm với một điểm trên đường tròn là bán kính."),
    () => choice(`Trong hình tròn, đoạn thẳng đi qua tâm và có hai đầu nằm trên đường tròn gọi là gì?`, "Đường kính", ["Bán kính", "Tâm", "Cạnh"], "Đoạn thẳng đi qua tâm, hai đầu nằm trên đường tròn là đường kính."),
    () => choice(`Điểm O nằm chính giữa hình tròn, cách đều mọi điểm trên đường tròn. Điểm O gọi là gì?`, "Tâm", ["Bán kính", "Đường kính", "Đỉnh"], "Điểm cách đều mọi điểm trên đường tròn là tâm."),
    () => input(`${L[2]} là trung điểm của đoạn thẳng ${L[0]}${L[1]}. Biết ${L[0]}${L[1]} = ${x * 2} cm. Độ dài đoạn thẳng ${L[0]}${L[2]} là bao nhiêu xăng-ti-mét?`, x, `Trung điểm chia đoạn thẳng thành hai phần bằng nhau: ${x * 2} : 2 = ${x} (cm)`, { unit: "cm" }),
    () => input(`${L[2]} là trung điểm của đoạn thẳng ${L[0]}${L[1]}. Biết ${L[0]}${L[2]} = ${x} cm. Đoạn thẳng ${L[0]}${L[1]} dài bao nhiêu xăng-ti-mét?`, x * 2, `${L[0]}${L[1]} gấp đôi ${L[0]}${L[2]}: ${x} × 2 = ${x * 2} (cm)`, { unit: "cm" }),
    () => choice(`Lúc ${h} giờ đúng, kim giờ và kim phút của đồng hồ tạo thành một góc vuông. Đúng hay sai?`, h === 3 || h === 9 ? "Đúng" : "Sai", ["Đúng", "Sai"],
      `Chỉ lúc 3 giờ và 9 giờ đúng, hai kim đồng hồ tạo thành góc vuông.`),
    () => input(`${sh[0][0].toUpperCase() + sh[0].slice(1)} có mấy góc vuông?`, sh[1], `${sh[0][0].toUpperCase() + sh[0].slice(1)} có ${sh[1]} góc vuông.`),
    () => input(`${kh[0].toUpperCase() + kh.slice(1)} có tất cả bao nhiêu ${kp[0]}?`, kp[1], `${kh[0].toUpperCase() + kh.slice(1)} có 6 mặt, 8 đỉnh và 12 cạnh.`),
    () => {
      const t = pick([
        ["Hình có 4 cạnh bằng nhau và 4 góc vuông là hình nào?", "Hình vuông"],
        ["Hình có 4 góc vuông, hai cạnh dài bằng nhau và hai cạnh ngắn bằng nhau là hình nào?", "Hình chữ nhật"],
        ["Hình có 3 cạnh và 3 góc là hình nào?", "Hình tam giác"],
        ["Hình không có cạnh nào, có tâm và bán kính là hình nào?", "Hình tròn"]
      ]);
      return choice(t[0], t[1], ["Hình vuông", "Hình chữ nhật", "Hình tam giác", "Hình tròn"].filter((v) => v !== t[1]), `Đáp án: ${t[1]}.`);
    },
    () => choice(`Muốn kiểm tra một góc có phải là góc vuông hay không, ta dùng dụng cụ nào?`, "Ê ke", ["Com-pa", "Cái cân", "Nhiệt kế"], "Ê ke dùng để kiểm tra và vẽ góc vuông.")
  );
}

/* ---------- 12. Thời gian ---------- */
const DIM = { 1: 31, 3: 31, 4: 30, 5: 31, 6: 30, 7: 31, 8: 31, 9: 30, 10: 31, 11: 30, 12: 31 };
const WD = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"];
const tStr = (t) => { const h = Math.floor(t / 60), m = t % 60; return m ? `${h} giờ ${m} phút` : `${h} giờ`; };
function timeQ() {
  const sh = rnd(6, 19), sm = rnd(0, 11) * 5, start = sh * 60 + sm, dur = rnd(2, 34) * 5, end = start + dur;
  const hh = rnd(1, 5), mm = rnd(1, 11) * 5, k = rnd(2, 9);
  const mo = pick(Object.keys(DIM).map(Number)), d1 = rnd(1, 14), w = rnd(0, 6), off = rnd(1, 13);
  const [n1] = two();
  const dstr = dur >= 60 ? `${Math.floor(dur / 60)} giờ${dur % 60 ? ` ${dur % 60} phút` : ""}` : `${dur} phút`;
  return any(
    () => input(`${n1} bắt đầu làm bài lúc ${tStr(start)} và làm xong lúc ${tStr(end)}. ${n1} làm bài trong bao nhiêu phút?`, dur, `Thời gian làm bài = giờ làm xong − giờ bắt đầu: ${tStr(end)} − ${tStr(start)} = ${dur} phút.`, { unit: "phút" }),
    () => {
      const offs = shuffle([-15, -10, -5, 5, 10, 15, 60]).slice(0, 3);
      return choice(`Buổi biểu diễn bắt đầu lúc ${tStr(start)} và kéo dài ${dstr}. Buổi biểu diễn kết thúc lúc mấy giờ?`, tStr(end), offs.map((o) => tStr(end + o)),
        `${tStr(start)} cộng thêm ${dstr} là ${tStr(end)}.`);
    },
    () => input(`Điền số thích hợp: ${hh} giờ ${mm} phút = … phút`, hh * 60 + mm, `${hh} giờ = ${hh * 60} phút; ${hh * 60} + ${mm} = ${hh * 60 + mm}`),
    () => input(`Điền số thích hợp: ${k} giờ = … phút`, k * 60, `1 giờ = 60 phút nên ${k} giờ = ${k} × 60 = ${k * 60} phút`),
    () => input(`Điền số thích hợp: ${k * 60} phút = … giờ`, k, `${k * 60} phút = ${k} giờ vì ${k} × 60 = ${k * 60}`),
    () => input(`Điền số thích hợp: ${k} ngày = … giờ`, k * 24, `1 ngày = 24 giờ nên ${k} ngày = ${k} × 24 = ${k * 24} giờ`),
    () => input(`Điền số thích hợp: ${k} tuần lễ = … ngày`, k * 7, `1 tuần lễ có 7 ngày nên ${k} tuần lễ có ${k} × 7 = ${k * 7} ngày`),
    () => input(`Điền số thích hợp: ${hh + 5} giờ ${60 - mm} phút còn gọi là ${hh + 6} giờ kém … phút`, mm, `${hh + 6} giờ kém ${mm} phút là ${hh + 5} giờ ${60 - mm} phút`),
    () => input(`Lúc ${hh + 2} giờ ${mm} phút, kim phút của đồng hồ chỉ vào số mấy?`, mm / 5, `Mỗi số trên mặt đồng hồ ứng với 5 phút: ${mm} : 5 = ${mm / 5}`),
    () => input(`Đồng hồ chỉ ${hh + 3} giờ, kim phút chỉ vào số ${mm / 5}. Vậy đồng hồ chỉ ${hh + 3} giờ … phút.`, mm, `Mỗi số ứng với 5 phút: ${mm / 5} × 5 = ${mm}`),
    () => input(`Tháng ${mo} có bao nhiêu ngày?`, DIM[mo], `Tháng ${mo} có ${DIM[mo]} ngày.`, { unit: "ngày" }),
    () => { const t30 = Math.random() < 0.5; return choice(`Tháng nào sau đây có ${t30 ? 30 : 31} ngày?`, `Tháng ${pick([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((m) => DIM[m] === (t30 ? 30 : 31)))}`,
      shuffle([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((m) => DIM[m] !== (t30 ? 30 : 31))).slice(0, 3).map((m) => `Tháng ${m}`), `Các tháng có 30 ngày: 4, 6, 9, 11. Các tháng có 31 ngày: 1, 3, 5, 7, 8, 10, 12.`); },
    () => {
      const ans = WD[(w + off) % 7];
      return choice(`Ngày ${d1} tháng ${mo} là ${WD[w]}. Hỏi ngày ${d1 + off} tháng ${mo} là thứ mấy?`, ans, shuffle(WD.filter((x) => x !== ans)).slice(0, 3),
        `Sau ${off} ngày, ta đếm tiếp ${off} thứ (cứ 7 ngày thì lặp lại): đó là ${ans}.`);
    },
    () => {
      const m2 = pick([1, 3, 5, 7, 8, 10, 12]), dd = rnd(1, 15), kk = rnd(2, 15);
      return input(`Hôm nay là ngày ${dd} tháng ${m2}. ${kk} ngày nữa là ngày bao nhiêu của tháng ${m2}?`, dd + kk, `${dd} + ${kk} = ${dd + kk}`);
    },
    () => input(`Từ nhà đến trường ${n1} đi mất ${hh * 5} phút. Mỗi ngày ${n1} đi học và về nhà (hai lượt) hết bao nhiêu phút trên đường?`, hh * 10, `${hh * 5} × 2 = ${hh * 10} (phút)`, { unit: "phút" }),
    () => input(`Mỗi tiết học kéo dài 35 phút. ${k % 4 + 2} tiết học liên tiếp kéo dài bao nhiêu phút (không kể giờ ra chơi)?`, 35 * (k % 4 + 2), `35 × ${k % 4 + 2} = ${35 * (k % 4 + 2)} (phút)`, { unit: "phút" }),
    () => input(`Một năm có bao nhiêu tháng?`, 12, "Một năm có 12 tháng.", { unit: "tháng" })
  );
}

/* ---------- 13. Thống kê và khả năng ---------- */
const SC = [
  { title: "Số quyển truyện mỗi bạn đã đọc", keys: names, unit: "quyển", who: "Bạn nào", most: "đọc được nhiều quyển nhất", least: "đọc được ít quyển nhất", all: "Cả bốn bạn đọc được tất cả" },
  { title: "Số cây mỗi lớp đã trồng", keys: ["Lớp 3A", "Lớp 3B", "Lớp 3C", "Lớp 3D", "Lớp 3E"], unit: "cây", who: "Lớp nào", most: "trồng được nhiều cây nhất", least: "trồng được ít cây nhất", all: "Cả bốn lớp trồng được tất cả" },
  { title: "Số bạn yêu thích mỗi môn thể thao", keys: ["Bóng đá", "Cầu lông", "Bơi lội", "Cờ vua", "Nhảy dây"], unit: "bạn", who: "Môn nào", most: "được nhiều bạn yêu thích nhất", least: "được ít bạn yêu thích nhất", all: "Bốn môn thể thao đó có tất cả" },
  { title: "Số kg trái cây cửa hàng bán được trong một ngày", keys: ["Cam", "Xoài", "Táo", "Chuối", "Nho"], unit: "kg", who: "Loại quả nào", most: "bán được nhiều nhất", least: "bán được ít nhất", all: "Cả bốn loại quả bán được tất cả" },
  { title: "Số con vật nuôi của mỗi gia đình", keys: ["Gia đình Nam", "Gia đình Lan", "Gia đình Hà", "Gia đình Bình", "Gia đình An"], unit: "con", who: "Gia đình nào", most: "nuôi nhiều con vật nhất", least: "nuôi ít con vật nhất", all: "Cả bốn gia đình nuôi tất cả" }
];
const PICT = [
  { title: "Số quả bán được trong ngày", unit: "quả", keys: [["Táo", "🍎"], ["Cam", "🍊"], ["Chuối", "🍌"], ["Nho", "🍇"]] },
  { title: "Số học sinh tham gia câu lạc bộ", unit: "bạn", keys: [["Vẽ", "🎨"], ["Hát", "🎤"], ["Đá bóng", "⚽"], ["Cờ vua", "♟️"]] },
  { title: "Số cây trồng ở vườn trường", unit: "cây", keys: [["Hoa hồng", "🌹"], ["Cây xoài", "🥭"], ["Cây phượng", "🌳"], ["Hoa cúc", "🌼"]] }
];
const SURE = ["chắc chắn", "có thể", "không thể"];
const FACTS = [
  ["Ngày mai mặt trời mọc ở hướng đông.", "chắc chắn"],
  ["Tuần sau trời sẽ mưa vào ngày thứ Ba.", "có thể"],
  ["Em tung một đồng xu, đồng xu rơi xuống mặt sấp.", "có thể"],
  ["Một năm có 13 tháng.", "không thể"],
  ["Sau thứ Hai là thứ Ba.", "chắc chắn"],
  ["Một con mèo biết bay như chim.", "không thể"],
  ["Tuần sau em được điểm 10 bài kiểm tra Toán.", "có thể"],
  ["Hôm nay là thứ Bảy, ngày mai là Chủ nhật.", "chắc chắn"],
  ["Tháng 2 năm nay có 35 ngày.", "không thể"],
  ["Một tuần lễ có 7 ngày.", "chắc chắn"],
  ["Cô giáo gọi bạn Nam lên bảng vào giờ Toán ngày mai.", "có thể"],
  ["Một cái cây tự đi bộ từ sân trường vào lớp học.", "không thể"],
  ["Nhiệt độ của nước đang sôi là 100 °C.", "chắc chắn"],
  ["Em ăn cơm trưa với món cá vào ngày mai.", "có thể"]
];
function statQ() {
  const sc = pick(SC), ks = shuffle(sc.keys).slice(0, 4), vs = shuffle(Array.from({ length: 36 }, (_, i) => i + 5)).slice(0, 4);
  const table = `${sc.title}:\n` + ks.map((k, i) => `${k}: ${vs[i]} ${sc.unit}`).join("\n");
  const mx = vs.indexOf(Math.max(...vs)), mn = vs.indexOf(Math.min(...vs));
  const i = rnd(0, 3); let j = rnd(0, 3); while (j === i) j = rnd(0, 3);
  const total = vs.reduce((p, q) => p + q, 0);
  const pc = pick(PICT), pk = shuffle(pc.keys).slice(0, 4), cnt = shuffle([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 4), per = pick([1, 2, 5, 10]);
  const ptable = `${pc.title} (mỗi hình ứng với ${per} ${pc.unit}):\n` + pk.map((k, t) => `${k[0]}: ${rep(k[1], cnt[t])}`).join("\n");
  const pm = cnt.indexOf(Math.max(...cnt));
  const a = rnd(1, 9), b = rnd(1, 9), color = Math.random() < 0.5 ? "đỏ" : "xanh", other = color === "đỏ" ? "xanh" : "đỏ";
  const kk = rnd(1, 9);
  const [n1] = two();
  return any(
    () => choice(`${table}\n${sc.who} ${sc.most}?`, ks[mx], ks.filter((_, t) => t !== mx), `Số lớn nhất là ${vs[mx]} ${sc.unit}, của ${ks[mx]}.`),
    () => choice(`${table}\n${sc.who} ${sc.least}?`, ks[mn], ks.filter((_, t) => t !== mn), `Số bé nhất là ${vs[mn]} ${sc.unit}, của ${ks[mn]}.`),
    () => input(`${table}\n${sc.all} bao nhiêu ${sc.unit}?`, total, `${vs.join(" + ")} = ${total}`, { unit: sc.unit }),
    () => {
      const hi = vs[i] > vs[j] ? i : j, lo = hi === i ? j : i;
      return input(`${table}\n${ks[hi]} nhiều hơn ${ks[lo]} bao nhiêu ${sc.unit}?`, vs[hi] - vs[lo], `${vs[hi]} − ${vs[lo]} = ${vs[hi] - vs[lo]}`, { unit: sc.unit });
    },
    () => input(`${table}\nSố ${sc.unit} của ${ks[i]} và ${ks[j]} cộng lại là bao nhiêu?`, vs[i] + vs[j], `${vs[i]} + ${vs[j]} = ${vs[i] + vs[j]}`, { unit: sc.unit }),
    () => input(`${ptable}\n${pk[0][0]} ứng với bao nhiêu ${pc.unit}?`, cnt[0] * per, `${cnt[0]} hình × ${per} = ${cnt[0] * per} ${pc.unit}`, { unit: pc.unit }),
    () => choice(`${ptable}\nMục nào có nhiều ${pc.unit} nhất?`, pk[pm][0], pk.filter((_, t) => t !== pm).map((x) => x[0]), `${pk[pm][0]} có nhiều hình nhất (${cnt[pm]} hình).`),
    () => input(`${ptable}\nTất cả có bao nhiêu ${pc.unit}?`, cnt.reduce((p, q) => p + q, 0) * per, `${cnt.join(" + ")} = ${cnt.reduce((p, q) => p + q, 0)} hình; ${cnt.reduce((p, q) => p + q, 0)} × ${per} = ${cnt.reduce((p, q) => p + q, 0) * per}`, { unit: pc.unit }),
    () => { const t = pick(FACTS); return choice(`Em hãy chọn mức độ cho sự kiện sau:\n"${t[0]}"`, t[1], SURE.filter((x) => x !== t[1]), `${t[1] === "chắc chắn" ? "Sự kiện này luôn xảy ra" : t[1] === "có thể" ? "Sự kiện này có thể xảy ra, cũng có thể không xảy ra" : "Sự kiện này không bao giờ xảy ra"} nên đáp án là: ${t[1]}.`); },
    () => {
      const ans = kk <= 6 ? "có thể" : "không thể";
      return choice(`Tung một con xúc xắc có 6 mặt (từ 1 đến 6 chấm). Khả năng xuất hiện mặt có ${kk} chấm là:`, ans, SURE.filter((x) => x !== ans), kk <= 6 ? `Xúc xắc có mặt ${kk} chấm nên có thể xuất hiện mặt đó, nhưng không chắc chắn vì còn các mặt khác.` : `Xúc xắc chỉ có các mặt từ 1 đến 6 chấm, không có mặt ${kk} chấm nên không thể xuất hiện.`);
    },
    () => {
      const ans = kk === 1 ? "không thể" : kk <= 6 ? "có thể" : "chắc chắn";
      return choice(`Tung một con xúc xắc có 6 mặt (từ 1 đến 6 chấm). Khả năng xuất hiện mặt có số chấm bé hơn ${kk} là:`, ans, SURE.filter((x) => x !== ans),
        kk === 1 ? "Không có mặt nào có số chấm bé hơn 1 nên không thể xảy ra." : kk <= 6 ? `Có các mặt bé hơn ${kk} chấm nhưng cũng có các mặt từ ${kk} chấm trở lên, nên có thể xảy ra.` : `Cả 6 mặt (từ 1 đến 6 chấm) đều bé hơn ${kk} nên chắc chắn xảy ra.`);
    },
    () => {
      const mode = rnd(0, 2);
      if (mode === 0) return choice(`Trong hộp có ${a} viên bi ${color} và ${b} viên bi ${other}. ${n1} nhắm mắt lấy ra 1 viên bi. Khả năng lấy được viên bi ${color} là:`, "có thể", ["chắc chắn", "không thể"], "Trong hộp có cả hai màu nên có thể lấy được bi màu đó.");
      if (mode === 1) return choice(`Trong hộp chỉ có ${a} viên bi ${color}. ${n1} nhắm mắt lấy ra 1 viên bi. Khả năng lấy được viên bi ${color} là:`, "chắc chắn", ["có thể", "không thể"], "Trong hộp chỉ có bi màu đó nên chắc chắn lấy được bi màu đó.");
      return choice(`Trong hộp chỉ có ${a} viên bi ${color}. ${n1} nhắm mắt lấy ra 1 viên bi. Khả năng lấy được viên bi ${other} là:`, "không thể", ["có thể", "chắc chắn"], "Trong hộp không có bi màu đó nên không thể lấy được.");
    },
    () => {
      const x = rnd(1, 9), y = pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== x));
      const ans = x > y ? "Bi đỏ" : "Bi xanh";
      return choice(`Trong hộp có ${x} viên bi đỏ và ${y} viên bi xanh. Lấy ngẫu nhiên 1 viên bi. Khả năng lấy được bi màu nào cao hơn?`, ans, ["Bi đỏ", "Bi xanh", "Như nhau"], `Màu nào có nhiều viên bi hơn thì dễ lấy được hơn: ${x} và ${y}.`);
    }
  );
}

/* ---------- 14. Bài toán có lời văn (hai bước tính) ---------- */
function wordQ() {
  const a = rnd(3, 9), b = rnd(6, 24), c = rnd(10, 80);
  const [n1, n2] = two();
  const obj = pick(OBJ), k = rnd(2, 9), m = rnd(5, 60), d = rnd(2, 9), q = rnd(5, 60), p = rnd(2, 15) * 1000, it = pick(ITEMS);
  const A = rnd(20, 90), t = rnd(2, 9);
  return any(
    () => input(`Cửa hàng có ${a} thùng nước, mỗi thùng ${b} chai. Sau đó nhập thêm ${c} chai nữa. Hỏi cửa hàng có tất cả bao nhiêu chai nước?`, a * b + c, `${a} × ${b} = ${a * b}; ${a * b} + ${c} = ${a * b + c}`, { unit: "chai" }),
    () => { const sold = rnd(2, a * b - 1); return input(`Một trại gà có ${a} chuồng, mỗi chuồng có ${b} con gà. Người ta đã bán đi ${sold} con. Hỏi trại còn lại bao nhiêu con gà?`, a * b - sold, `${a} × ${b} = ${a * b}; ${a * b} − ${sold} = ${a * b - sold}`, { unit: "con" }); },
    () => input(`${n1} có ${A} ${obj}. ${n2} có số ${obj} gấp ${k} lần của ${n1}. Hỏi cả hai bạn có tất cả bao nhiêu ${obj}?`, A * (k + 1), `${n2} có: ${A} × ${k} = ${A * k}; cả hai bạn có: ${A * k} + ${A} = ${A * (k + 1)}`, { unit: obj }),
    () => input(`Có ${d * q} quyển vở chia đều cho ${d} bạn. Sau đó mỗi bạn được thưởng thêm ${t} quyển. Hỏi mỗi bạn có tất cả bao nhiêu quyển vở?`, q + t, `${d * q} : ${d} = ${q}; ${q} + ${t} = ${q + t}`, { unit: "quyển" }),
    () => {
      const x = rnd(2, 5), pay = pick([50000, 100000].filter((v) => v > x * p));
      return input(`${n1} mua ${x} ${it} giá ${N(p)} đồng một cái và đưa cô bán hàng ${N(pay)} đồng. Hỏi cô bán hàng trả lại ${n1} bao nhiêu đồng?`, pay - x * p, `Tiền mua: ${N(p)} × ${x} = ${N(x * p)}; tiền trả lại: ${N(pay)} − ${N(x * p)} = ${N(pay - x * p)}`, { unit: "đồng" });
    },
    () => input(`Một sợi dây dài ${d * q + m} m. Người ta cắt bỏ ${m} m rồi chia phần còn lại thành ${d} đoạn bằng nhau. Hỏi mỗi đoạn dài bao nhiêu mét?`, q, `Phần còn lại: ${d * q + m} − ${m} = ${d * q}; mỗi đoạn: ${d * q} : ${d} = ${q}`, { unit: "m" }),
    () => input(`Tuần đầu cửa hàng bán được ${A * 10} kg gạo, tuần sau bán nhiều hơn tuần đầu ${m} kg. Hỏi cả hai tuần cửa hàng bán được bao nhiêu ki-lô-gam gạo?`, A * 20 + m, `Tuần sau: ${A * 10} + ${m} = ${A * 10 + m}; cả hai tuần: ${A * 10} + ${A * 10 + m} = ${A * 20 + m}`, { unit: "kg" }),
    () => { const n = rnd(100, 300), c2 = rnd(5, 15), dd = rnd(3, 9); return input(`Quyển truyện dày ${n} trang. Mỗi ngày ${n1} đọc ${c2} trang. Sau ${dd} ngày, ${n1} còn bao nhiêu trang chưa đọc?`, n - c2 * dd, `Số trang đã đọc: ${c2} × ${dd} = ${c2 * dd}; còn lại: ${n} − ${c2 * dd} = ${n - c2 * dd}`, { unit: "trang" }); },
    () => { const per = rnd(4, 9), r = rnd(1, per - 1), n = per * rnd(4, 20) + r; return input(`Một đoàn có ${n} người đi tham quan. Mỗi xe chở được ${per} người. Hỏi cần ít nhất bao nhiêu xe để chở hết đoàn?`, Math.floor(n / per) + 1, `${n} : ${per} = ${Math.floor(n / per)} (dư ${r}), nên cần thêm 1 xe nữa: ${Math.floor(n / per) + 1} xe`, { unit: "xe" }); },
    () => input(`Thùng thứ nhất chứa ${A} lít dầu. Thùng thứ hai chứa ít hơn thùng thứ nhất ${t} lít. Hỏi cả hai thùng chứa bao nhiêu lít dầu?`, 2 * A - t, `Thùng thứ hai: ${A} − ${t} = ${A - t}; cả hai thùng: ${A} + ${A - t} = ${2 * A - t}`, { unit: "lít" }),
    () => { const p2 = rnd(2, 9) * 1000, x = rnd(2, 5), y = rnd(2, 5); return input(`${n1} mua ${x} cái bút giá ${N(p)} đồng một cái và ${y} quyển vở giá ${N(p2)} đồng một quyển. Hỏi ${n1} phải trả tất cả bao nhiêu đồng?`, x * p + y * p2, `Tiền bút: ${N(p)} × ${x} = ${N(p * x)}; tiền vở: ${N(p2)} × ${y} = ${N(p2 * y)}; tất cả: ${N(x * p + y * p2)}`, { unit: "đồng" }); },
    () => { const e = rnd(1, 5); return input(`Lớp 3A có ${d * q} học sinh xếp thành ${d} hàng đều nhau. Lớp 3B có ${t} hàng, mỗi hàng nhiều hơn mỗi hàng của lớp 3A ${e} bạn. Hỏi lớp 3B có bao nhiêu học sinh?`, t * (q + e), `Mỗi hàng lớp 3A: ${d * q} : ${d} = ${q}; mỗi hàng lớp 3B: ${q} + ${e} = ${q + e}; lớp 3B: ${q + e} × ${t} = ${t * (q + e)}`, { unit: "học sinh" }); },
    () => {
      let x, y, z;
      do { x = rnd(2, 12); y = rnd(2, 9); z = rnd(2, 9); } while (x === z || y === z || y === 2 && z === 2);
      return choice(`Mỗi hộp có ${x} cái bánh. Mẹ mua ${y} hộp và thêm ${z} cái bánh lẻ. Biểu thức nào cho biết số bánh mẹ mua tất cả?`,
        `${x} × ${y} + ${z}`, [`${x} + ${y} × ${z}`, `(${x} + ${y}) × ${z}`, `${x} × ${y} − ${z}`], `Số bánh trong các hộp: ${x} × ${y}; thêm ${z} cái lẻ: ${x} × ${y} + ${z}.`);
    }
  );
}

/* ================= NÂNG CAO ================= */

/* ---------- A1. Tìm x ---------- */
function findXQ() {
  const a = rnd(2, 9), b = rnd(2, 9), x = rnd(2, 40), c = rnd(2, 60);
  const q = rnd(2, 20), q1 = rnd(2, 9), big = rnd(100, 5000), big2 = rnd(100, 5000);
  const m = rnd(2, 9), [n1] = two();
  const T = (s) => `Tìm x: ${s}`;
  return any(
    () => input(T(`${a} × x = ${a * x}`), x, `x = ${a * x} : ${a} = ${x}`),
    () => input(T(`x × ${a} = ${a * x}`), x, `x = ${a * x} : ${a} = ${x}`),
    () => input(T(`x : ${a} = ${q}`), a * q, `x = ${q} × ${a} = ${a * q}`),
    () => input(T(`${x * q1} : x = ${q1}`), x, `Số chia = số bị chia : thương: x = ${x * q1} : ${q1} = ${x}`),
    () => input(T(`x + ${big} = ${big + big2}`), big2, `x = ${N(big + big2)} − ${N(big)} = ${N(big2)}`),
    () => input(T(`x − ${big} = ${big2}`), big + big2, `x = ${N(big2)} + ${N(big)} = ${N(big + big2)}`),
    () => input(T(`${big + big2} − x = ${big}`), big2, `x = ${N(big + big2)} − ${N(big)} = ${N(big2)}`),
    () => input(T(`(x + ${c}) × ${a} = ${(x + c) * a}`), x, `x + ${c} = ${(x + c) * a} : ${a} = ${x + c}; x = ${x + c} − ${c} = ${x}`),
    () => input(T(`(x − ${c}) : ${a} = ${q}`), q * a + c, `x − ${c} = ${q} × ${a} = ${q * a}; x = ${q * a} + ${c} = ${q * a + c}`),
    () => input(T(`${a} × x + ${c} = ${a * x + c}`), x, `${a} × x = ${a * x + c} − ${c} = ${a * x}; x = ${a * x} : ${a} = ${x}`),
    () => { const y = rnd(a * 1, 60) , cc = a * y - rnd(1, a * y - 1); return input(T(`${a} × x − ${cc} = ${a * y - cc}`), y, `${a} × x = ${a * y - cc} + ${cc} = ${a * y}; x = ${a * y} : ${a} = ${y}`); },
    () => input(T(`x : ${a} + ${c} = ${q + c}`), a * q, `x : ${a} = ${q + c} − ${c} = ${q}; x = ${q} × ${a} = ${a * q}`),
    () => input(T(`x × ${a} + x × ${b} = ${(a + b) * x}`), x, `x × (${a} + ${b}) = ${(a + b) * x}; x × ${a + b} = ${(a + b) * x}; x = ${x}`),
    () => input(T(`x × ${a} = ${b} × ${a * m}`), b * m, `${b} × ${a * m} = ${b * a * m}; x = ${b * a * m} : ${a} = ${b * m}`),
    () => input(T(`x − ${a} × ${b} = ${c}`), c + a * b, `${a} × ${b} = ${a * b}; x = ${c} + ${a * b} = ${c + a * b}`),
    () => { const s = a * b + x + c; return input(T(`${s} − (x + ${c}) = ${a * b}`), x, `x + ${c} = ${s} − ${a * b} = ${s - a * b}; x = ${s - a * b} − ${c} = ${x}`); },
    () => input(`Một số nhân với ${a} rồi cộng ${c} thì được ${a * x + c}. Tìm số đó.`, x, `Số đó nhân ${a} là ${a * x + c} − ${c} = ${a * x}; số đó là ${a * x} : ${a} = ${x}`),
    () => input(`${n1} nghĩ ra một số. Lấy số đó chia cho ${a} rồi trừ đi ${b} được ${q}. Hỏi ${n1} nghĩ ra số nào?`, a * (q + b), `Số đó chia ${a} là ${q} + ${b} = ${q + b}; số đó là ${q + b} × ${a} = ${a * (q + b)}`)
  );
}

/* ---------- A2. Rút về đơn vị ---------- */
function unitaryQ() {
  const a = rnd(2, 9); let b = rnd(2, 10); while (b === a) b = rnd(2, 10);
  const u = rnd(3, 9), [c, item] = pick(CT), it = pick(ITEMS);
  const pu = rnd(2, 12) * 1000;
  const di = [2, 3, 4, 6], aa = pick(di), dd = rnd(2, 9), tot = aa * dd;
  const bb = pick([1, 2, 3, 4, 6, 8, 9].filter((v) => v !== aa && tot % v === 0));
  return any(
    () => input(`Mua ${a} ${it} hết ${N(a * pu)} đồng. Hỏi mua ${b} ${it} như vậy hết bao nhiêu đồng?`, b * pu, `Giá một cái: ${N(a * pu)} : ${a} = ${N(pu)} đồng; ${b} cái: ${N(pu)} × ${b} = ${N(b * pu)} đồng`, { unit: "đồng" }),
    () => input(`${a} ${c} như nhau có tất cả ${a * u} ${item}. Hỏi ${b} ${c} như vậy có bao nhiêu ${item}?`, b * u, `Mỗi ${c} có ${a * u} : ${a} = ${u} ${item}; ${b} ${c} có ${u} × ${b} = ${b * u} ${item}`, { unit: item }),
    () => input(`${a} bao gạo như nhau nặng ${a * u * 5} kg. Hỏi ${b} bao gạo như vậy nặng bao nhiêu ki-lô-gam?`, b * u * 5, `Mỗi bao nặng ${a * u * 5} : ${a} = ${u * 5} kg; ${b} bao nặng ${u * 5} × ${b} = ${b * u * 5} kg`, { unit: "kg" }),
    () => input(`${a} ${c} có tất cả ${a * u} ${item}. Hỏi ${b * u} ${item} thì cần bao nhiêu ${c} như vậy?`, b, `Mỗi ${c} có ${u} ${item}; số ${c} cần là ${b * u} : ${u} = ${b}`, { unit: c }),
    () => input(`${aa} người thợ làm xong một công việc trong ${dd} ngày (mỗi người làm như nhau). Hỏi nếu có ${bb} người thợ thì làm xong công việc đó trong mấy ngày?`, tot / bb, `Một người làm xong trong ${aa} × ${dd} = ${tot} ngày; ${bb} người làm xong trong ${tot} : ${bb} = ${tot / bb} ngày`, { unit: "ngày" }),
    () => { const pay = (b * pu < 100000 ? 100000 : 200000); return input(`Mua ${a} ${it} hết ${N(a * pu)} đồng. ${pick(names)} mua ${b} ${it} như vậy và đưa cô bán hàng ${N(pay)} đồng. Hỏi cô bán hàng phải trả lại bao nhiêu đồng?`, pay - b * pu, `Giá một cái: ${N(pu)} đồng; ${b} cái hết ${N(b * pu)} đồng; trả lại ${N(pay)} − ${N(b * pu)} = ${N(pay - b * pu)} đồng`, { unit: "đồng" }); },
    () => input(`Có ${a * u * 10} lít nước mắm đựng đều trong ${a} can. Hỏi ${b} can như vậy đựng bao nhiêu lít nước mắm?`, b * u * 10, `Mỗi can đựng ${a * u * 10} : ${a} = ${u * 10} lít; ${b} can đựng ${u * 10} × ${b} = ${b * u * 10} lít`, { unit: "lít" }),
    () => input(`${a} giờ ô tô đi được ${a * u * 10} km (mỗi giờ đi được quãng đường như nhau). Hỏi trong ${b} giờ ô tô đó đi được bao nhiêu ki-lô-mét?`, b * u * 10, `Mỗi giờ đi được ${a * u * 10} : ${a} = ${u * 10} km; ${b} giờ đi được ${u * 10} × ${b} = ${b * u * 10} km`, { unit: "km" })
  );
}

/* ---------- A3. Gấp, giảm kết hợp nhiều hơn, ít hơn ---------- */
function timesMoreQ() {
  const [n1, n2, n3] = three();
  const obj = pick(OBJ), k = rnd(2, 6), a = rnd(3, 30), mm = rnd(2, 20), s = rnd(2, 9);
  return any(
    () => input(`${n1} có ${a} ${obj}. ${n2} có gấp ${k} lần số ${obj} của ${n1}. ${n3} có nhiều hơn ${n2} ${mm} ${obj}. Hỏi ${n3} có bao nhiêu ${obj}?`, a * k + mm, `${n2} có ${a} × ${k} = ${a * k}; ${n3} có ${a * k} + ${mm} = ${a * k + mm}`, { unit: obj }),
    () => input(`${n1} có ${a} ${obj}. ${n2} có gấp ${k} lần số ${obj} của ${n1}. ${n3} có ít hơn ${n2} ${Math.min(mm, a * k - 1)} ${obj}. Hỏi ${n3} có bao nhiêu ${obj}?`, a * k - Math.min(mm, a * k - 1), `${n2} có ${a} × ${k} = ${a * k}; ${n3} có ${a * k} − ${Math.min(mm, a * k - 1)} = ${a * k - Math.min(mm, a * k - 1)}`, { unit: obj }),
    () => input(`${n1} có ${a} ${obj}. ${n2} có gấp ${k} lần ${n1}. ${n3} có nhiều hơn ${n1} ${mm} ${obj}. Hỏi cả ba bạn có tất cả bao nhiêu ${obj}?`, a + a * k + a + mm, `${n2}: ${a * k}; ${n3}: ${a} + ${mm} = ${a + mm}; cả ba bạn: ${a} + ${a * k} + ${a + mm} = ${2 * a + a * k + mm}`, { unit: obj }),
    () => input(`Tổng của hai số là ${s * (k + 1)}. Số lớn gấp ${k} lần số bé. Tìm số lớn.`, s * k, `Coi số bé là 1 phần thì số lớn là ${k} phần. Tổng số phần: 1 + ${k} = ${k + 1}; số bé: ${s * (k + 1)} : ${k + 1} = ${s}; số lớn: ${s} × ${k} = ${s * k}`),
    () => input(`Tổng của hai số là ${s * (k + 1)}. Số lớn gấp ${k} lần số bé. Tìm số bé.`, s, `Tổng số phần: 1 + ${k} = ${k + 1}; số bé: ${s * (k + 1)} : ${k + 1} = ${s}`),
    () => input(`Số lớn gấp ${k} lần số bé và hơn số bé ${s * (k - 1)} đơn vị. Tìm số bé.`, s, `Số lớn hơn số bé ${k - 1} phần, ứng với ${s * (k - 1)}. Số bé: ${s * (k - 1)} : ${k - 1} = ${s}`),
    () => { const m2 = rnd(2, 6), t = rnd(2, 12); return input(`Lấy ${m2 * t} gấp lên ${k} lần rồi giảm đi ${m2} lần. Kết quả là bao nhiêu?`, t * k, `${m2 * t} × ${k} = ${m2 * t * k}; ${m2 * t * k} : ${m2} = ${t * k}`); },
    () => input(`Hộp xanh có ${a * k} cái kẹo. Số kẹo ở hộp đỏ bằng số kẹo ở hộp xanh giảm đi ${k} lần. Hộp vàng có nhiều hơn hộp đỏ ${mm} cái kẹo. Hỏi hộp vàng có bao nhiêu cái kẹo?`, a + mm, `Hộp đỏ: ${a * k} : ${k} = ${a}; hộp vàng: ${a} + ${mm} = ${a + mm}`, { unit: "cái kẹo" }),
    () => choice(`Số ${a * k} so với số ${a}, câu nào sau đây đúng?`, `Số ${a * k} gấp ${k} lần số ${a}`,
      [`Số ${a * k} hơn số ${a} là ${k} đơn vị`, `Số ${a * k} gấp ${a} lần số ${k}`, `Số ${a * k} gấp ${k + 1} lần số ${a}`], `${a * k} : ${a} = ${k} nên số ${a * k} gấp ${k} lần số ${a}.`),
    () => input(`Con đang ${s} tuổi, mẹ gấp ${k + 1} lần tuổi con. Mẹ hơn con bao nhiêu tuổi?`, s * k, `Tuổi mẹ: ${s} × ${k + 1} = ${s * (k + 1)}; mẹ hơn con ${s * (k + 1)} − ${s} = ${s * k} tuổi`, { unit: "tuổi" })
  );
}

/* ---------- A4. Quy luật dãy số ---------- */
function patternQ() {
  const s = rnd(1, 40), d = rnd(2, 9), n = rnd(8, 25);
  const ar = (i) => s + i * d;
  const j = rnd(1, 4);
  return any(
    () => input(`Tìm số tiếp theo của dãy số: ${[0, 1, 2, 3, 4].map(ar).join("; ")}; …`, ar(5), `Mỗi số hơn số liền trước ${d} đơn vị. Số tiếp theo: ${ar(4)} + ${d} = ${ar(5)}`),
    () => { const top = d * 6 + s; return input(`Tìm số tiếp theo của dãy số: ${[0, 1, 2, 3, 4].map((i) => top - i * d).join("; ")}; …`, top - 5 * d, `Mỗi số kém số liền trước ${d} đơn vị. Số tiếp theo: ${top - 4 * d} − ${d} = ${top - 5 * d}`); },
    () => { const r = rnd(2, 3), g = rnd(1, 4); return input(`Tìm số tiếp theo của dãy số: ${[0, 1, 2, 3].map((i) => g * Math.pow(r, i)).join("; ")}; …`, g * Math.pow(r, 4), `Mỗi số gấp số liền trước ${r} lần. Số tiếp theo: ${g * Math.pow(r, 3)} × ${r} = ${g * Math.pow(r, 4)}`); },
    () => { const e = rnd(2, 9), t = [s, s + d, s + d + e, s + 2 * d + e, s + 2 * d + 2 * e]; return input(`Tìm số tiếp theo của dãy số: ${t.join("; ")}; …`, s + 3 * d + 2 * e, `Dãy cộng lần lượt thêm ${d}, thêm ${e}, thêm ${d}, thêm ${e}, … Số tiếp theo: ${t[4]} + ${d} = ${s + 3 * d + 2 * e}`); },
    () => { const e = pick([1, 2, 3]), t = [s]; for (let i = 1; i <= 4; i++) t.push(t[i - 1] + e * i); return input(`Tìm số tiếp theo của dãy số: ${t.join("; ")}; …`, t[4] + 5 * e, `Các số được cộng thêm ${e}, ${2 * e}, ${3 * e}, ${4 * e}, … Số tiếp theo: ${t[4]} + ${5 * e} = ${t[4] + 5 * e}`); },
    () => { const x = rnd(1, 6), y = rnd(1, 6), t = [x, y]; for (let i = 2; i < 6; i++) t.push(t[i - 1] + t[i - 2]); return input(`Tìm số tiếp theo của dãy số: ${t.join("; ")}; … (mỗi số kể từ số thứ ba bằng tổng hai số đứng ngay trước nó)`, t[5] + t[4], `${t[4]} + ${t[5]} = ${t[4] + t[5]}`); },
    () => { const c = rnd(0, 5); return input(`Tìm số tiếp theo của dãy số: ${[1, 2, 3, 4, 5].map((i) => i * i + c).join("; ")}; …`, 36 + c, `Mỗi số bằng một số nhân với chính nó${c ? ` rồi cộng thêm ${c}` : ""}: 1 × 1${c ? ` + ${c}` : ""}, 2 × 2${c ? ` + ${c}` : ""}, 3 × 3${c ? ` + ${c}` : ""}, … Số tiếp theo: 6 × 6${c ? ` + ${c}` : ""} = ${36 + c}`); },
    () => { const t = [0, 1, 2, 3, 4, 5].map(ar); return input(`Tìm số còn thiếu trong dãy số: ${t.map((v, i) => (i === j + 1 ? "□" : v)).join("; ")}`, t[j + 1], `Mỗi số hơn số liền trước ${d} đơn vị: ${t[j]} + ${d} = ${t[j + 1]}`); },
    () => input(`Cho dãy số: ${ar(0)}; ${ar(1)}; ${ar(2)}; ${ar(3)}; … Số hạng thứ ${n} của dãy là số nào?`, ar(n - 1), `Số hạng thứ ${n} bằng ${ar(0)} + ${n - 1} × ${d} = ${ar(n - 1)}`),
    () => input(`Dãy số ${ar(0)}; ${ar(1)}; ${ar(2)}; …; ${ar(n - 1)} (mỗi số hơn số liền trước ${d} đơn vị) có bao nhiêu số hạng?`, n, `(${ar(n - 1)} − ${ar(0)}) : ${d} + 1 = ${n - 1} + 1 = ${n}`, { unit: "số" }),
    () => { const k = rnd(3, 9), c = rnd(6, 15); return input(`Dãy số ${k}; ${2 * k}; ${3 * k}; …; ${c * k} gồm các số trong bảng nhân ${k}. Dãy có bao nhiêu số hạng?`, c, `Các số là ${k} × 1, ${k} × 2, …, ${k} × ${c} nên có ${c} số hạng.`, { unit: "số" }); }
  );
}

/* ---------- A5. Chu vi, diện tích nâng cao ---------- */
function areaAdvQ() {
  const a = rnd(6, 24), b = rnd(3, Math.min(a - 1, 9)), s = rnd(3, 10), c = rnd(2, Math.min(b - 1, 5)), n = rnd(2, 6), e = rnd(2, 9), k = rnd(2, 5);
  const P = (a + b) * 2;
  const m = rnd(2, 6), r = rnd(2, 5), g = rnd(2, 4), sq = rnd(2, 9);
  return any(
    () => input(`Hình chữ nhật có chu vi ${P} cm, chiều dài ${a} cm. Tính diện tích hình chữ nhật đó.`, a * b, `Chiều rộng: ${P} : 2 − ${a} = ${b} cm; diện tích: ${a} × ${b} = ${a * b} cm²`, { unit: "cm²" }),
    () => input(`Hình vuông có diện tích ${s * s} cm². Tính chu vi hình vuông đó.`, s * 4, `Vì ${s} × ${s} = ${s * s} nên cạnh dài ${s} cm; chu vi: ${s} × 4 = ${s * 4} cm`, { unit: "cm" }),
    () => input(`Hình vuông có chu vi ${s * 4} cm. Tính diện tích hình vuông đó.`, s * s, `Cạnh: ${s * 4} : 4 = ${s} cm; diện tích: ${s} × ${s} = ${s * s} cm²`, { unit: "cm²" }),
    () => input(`Ghép ${n} hình vuông cạnh ${e} cm thành một hình chữ nhật (xếp thành một hàng). Chu vi hình chữ nhật đó là bao nhiêu xăng-ti-mét?`, (n + 1) * 2 * e, `Chiều dài: ${n} × ${e} = ${n * e} cm; chiều rộng: ${e} cm; chu vi: (${n * e} + ${e}) × 2 = ${(n + 1) * 2 * e} cm`, { unit: "cm" }),
    () => input(`Ghép ${n} hình vuông cạnh ${e} cm thành một hình chữ nhật (xếp thành một hàng). Diện tích hình chữ nhật đó là bao nhiêu xăng-ti-mét vuông?`, n * e * e, `Diện tích mỗi hình vuông: ${e} × ${e} = ${e * e}; ${n} hình vuông: ${e * e} × ${n} = ${n * e * e} cm²`, { unit: "cm²" }),
    () => input(`Từ một tấm bìa hình chữ nhật dài ${a} cm, rộng ${b} cm, người ta cắt đi một hình vuông cạnh ${c} cm ở một góc. Diện tích phần bìa còn lại là bao nhiêu xăng-ti-mét vuông?`, a * b - c * c, `Diện tích tấm bìa: ${a} × ${b} = ${a * b}; hình vuông bị cắt: ${c} × ${c} = ${c * c}; còn lại: ${a * b - c * c} cm²`, { unit: "cm²" }),
    () => input(`Từ một tấm bìa hình chữ nhật dài ${a} cm, rộng ${b} cm, người ta cắt đi một hình vuông cạnh ${c} cm ở một góc. Chu vi phần bìa còn lại là bao nhiêu xăng-ti-mét?`, P, `Cắt một hình vuông ở góc thì chu vi không đổi: (${a} + ${b}) × 2 = ${P} cm`, { unit: "cm" }),
    () => input(`Hình chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm. Nếu tăng chiều dài lên gấp ${k} lần và giữ nguyên chiều rộng thì diện tích mới là bao nhiêu xăng-ti-mét vuông?`, a * k * b, `Chiều dài mới: ${a} × ${k} = ${a * k} cm; diện tích mới: ${a * k} × ${b} = ${a * k * b} cm²`, { unit: "cm²" }),
    () => input(`Cạnh của một hình vuông tăng lên gấp ${r} lần. Khi đó diện tích hình vuông gấp lên bao nhiêu lần?`, r * r, `Cạnh mới ${r} × cạnh cũ nên diện tích mới gấp ${r} × ${r} = ${r * r} lần.`, { unit: "lần" }),
    () => input(`Cạnh của một hình vuông tăng lên gấp ${r} lần. Khi đó chu vi hình vuông gấp lên bao nhiêu lần?`, r, `Chu vi bằng 4 lần cạnh nên chu vi cũng gấp lên ${r} lần.`, { unit: "lần" }),
    () => input(`Một tấm bìa hình chữ nhật dài ${sq * m} cm, rộng ${sq * r} cm được cắt thành các hình vuông cạnh ${sq} cm. Cắt được bao nhiêu hình vuông?`, m * r, `Theo chiều dài: ${sq * m} : ${sq} = ${m} hình; theo chiều rộng: ${sq * r} : ${sq} = ${r} hình; tất cả ${m} × ${r} = ${m * r} hình`, { unit: "hình vuông" }),
    () => input(`Nền nhà hình chữ nhật dài ${g * m} m, rộng ${g * r} m được lát bằng các viên gạch hình vuông cạnh ${g} m. Cần bao nhiêu viên gạch để lát kín nền nhà?`, m * r, `Theo chiều dài: ${m} viên; theo chiều rộng: ${r} viên; tất cả: ${m} × ${r} = ${m * r} viên`, { unit: "viên" }),
    () => input(`Mảnh vườn hình chữ nhật dài ${a} m, rộng ${b} m, được rào xung quanh và chừa một cổng rộng ${g} m. Hàng rào dài bao nhiêu mét?`, P - g, `Chu vi mảnh vườn: (${a} + ${b}) × 2 = ${P} m; trừ cổng: ${P} − ${g} = ${P - g} m`, { unit: "m" }),
    () => { const c0 = rnd(5, 20), l = rnd(c0 + 1, 2 * c0 - 1); return input(`Hình chữ nhật có chu vi bằng chu vi hình vuông cạnh ${c0} cm. Biết chiều dài hình chữ nhật là ${l} cm. Tìm chiều rộng hình chữ nhật.`, 2 * c0 - l, `Chu vi: ${c0} × 4 = ${4 * c0} cm; nửa chu vi: ${2 * c0}; chiều rộng: ${2 * c0} − ${l} = ${2 * c0 - l} cm`, { unit: "cm" }); },
    () => input(`Hình chữ nhật có diện tích ${a * b} cm², chiều rộng ${b} cm. Tính chu vi hình chữ nhật đó.`, P, `Chiều dài: ${a * b} : ${b} = ${a} cm; chu vi: (${a} + ${b}) × 2 = ${P} cm`, { unit: "cm" })
  );
}

/* ---------- A6. Tính khéo, tuổi, đếm, suy luận ---------- */
function brainQ() {
  const [n1] = two();
  const x = rnd(11, 89), y = rnd(11, 89), kk = rnd(3, 9), L = rnd(2, 9);
  const hh = rnd(8, 30), t = rnd(1, 9), b = rnd(3, 10), k = rnd(2, 5);
  const hd = rnd(24, 36);
  const nn = rnd(3, 8), per = rnd(2, 9), mm = rnd(4, 12), dd = rnd(2, 9);
  const digit = (S) => { const d = []; let rem = S; for (let i = 0; i < 4; i++) { d.push(Math.min(9, rem)); rem -= d[i]; } return +d.join(""); };
  const digitMin = (S) => { const d = [0, 0, 0, 0]; let rem = S; for (let i = 3; i >= 1; i--) { d[i] = Math.min(9, rem - 1); rem -= d[i]; } d[0] = rem; return +d.join(""); };
  const S = rnd(3, 34), n10 = rnd(10, 60), cnt = rnd(5, 28);
  return any(
    () => input(`Tính nhanh: ${kk * 10 + 7} × ${L} + ${kk * 10 + 7} × ${10 - L}`, (kk * 10 + 7) * 10, `${kk * 10 + 7} × (${L} + ${10 - L}) = ${kk * 10 + 7} × 10 = ${(kk * 10 + 7) * 10}`),
    () => { const arr = shuffle([x, y, 100 - x, 100 - y]); return input(`Tính nhanh: ${arr.join(" + ")}`, 200, `Ghép các cặp có tổng bằng 100: ${x} + ${100 - x} = 100 và ${y} + ${100 - y} = 100; tổng là 200.`); },
    () => input(`Tính nhanh: 25 × ${L + 1} × 4`, 100 * (L + 1), `25 × 4 = 100; 100 × ${L + 1} = ${100 * (L + 1)}`),
    () => input(`Tính nhanh: ${L + 1} × 125 × 8`, 1000 * (L + 1), `125 × 8 = 1000; 1000 × ${L + 1} = ${N(1000 * (L + 1))}`),
    () => input(`Tính nhanh: 1 + 2 + 3 + … + ${n10 % 20 + 10}`, (n10 % 20 + 10) * (n10 % 20 + 11) / 2, `Ghép cặp đầu với cuối: tổng = ${n10 % 20 + 10} × ${n10 % 20 + 11} : 2 = ${(n10 % 20 + 10) * (n10 % 20 + 11) / 2}`),
    () => input(`Tính nhanh: ${kk * 11} × ${L + 4} − ${kk * 11} × ${L + 3}`, kk * 11, `${kk * 11} × (${L + 4} − ${L + 3}) = ${kk * 11} × 1 = ${kk * 11}`),
    () => {
      const f = pick([2, 3, 4]), g = f === 2 ? rnd(12, 18) : f === 3 ? rnd(8, 12) : rnd(6, 9), tt = rnd(1, 3), bb = g - tt, D = f * g;
      return input(`Năm nay con ${bb} tuổi, mẹ ${bb + D} tuổi. Sau bao nhiêu năm nữa thì tuổi mẹ gấp ${f + 1} lần tuổi con?`, tt,
        `Hiệu tuổi hai mẹ con không đổi: ${bb + D} − ${bb} = ${D}. Khi mẹ gấp ${f + 1} lần con thì hiệu là ${f} phần, nên tuổi con khi đó là ${D} : ${f} = ${g}. Số năm: ${g} − ${bb} = ${tt}`, { unit: "năm" });
    },
    () => input(`Mẹ hơn con ${hd} tuổi. Khi con ${t + b} tuổi thì mẹ bao nhiêu tuổi?`, hd + t + b, `Hiệu tuổi không đổi: ${t + b} + ${hd} = ${hd + t + b}`, { unit: "tuổi" }),
    () => input(`Tổng số tuổi của hai anh em hiện nay là ${2 * b + hh % 7 + 2}. Anh hơn em ${hh % 7 + 2} tuổi. Hỏi hiện nay em bao nhiêu tuổi?`, b, `Em: (${2 * b + hh % 7 + 2} − ${hh % 7 + 2}) : 2 = ${b}`, { unit: "tuổi" }),
    () => input(`Hiện nay hai mẹ con có tổng số tuổi là ${hh + 25}. Hỏi sau ${t} năm nữa tổng số tuổi của hai mẹ con là bao nhiêu?`, hh + 25 + 2 * t, `Mỗi người thêm ${t} tuổi nên tổng thêm ${t} × 2 = ${2 * t}; ${hh + 25} + ${2 * t} = ${hh + 25 + 2 * t}`, { unit: "tuổi" }),
    () => input(`Trên một đường thẳng có ${nn} điểm phân biệt. Hỏi có bao nhiêu đoạn thẳng có hai đầu là hai trong các điểm đó?`, nn * (nn - 1) / 2, `Mỗi điểm nối với ${nn - 1} điểm khác; ${nn} × ${nn - 1} = ${nn * (nn - 1)} nhưng mỗi đoạn được đếm hai lần: ${nn * (nn - 1)} : 2 = ${nn * (nn - 1) / 2}`, { unit: "đoạn thẳng" }),
    () => input(`Có ${nn} bạn gặp nhau, hai bạn bất kì bắt tay nhau đúng một lần. Hỏi có tất cả bao nhiêu cái bắt tay?`, nn * (nn - 1) / 2, `${nn} × ${nn - 1} : 2 = ${nn * (nn - 1) / 2}`, { unit: "cái bắt tay" }),
    () => { const w = rnd(2, 4); const ans = w === 2 ? 5 : w === 3 ? 14 : 30; return input(`Một hình vuông được chia thành ${w} × ${w} ô vuông nhỏ bằng nhau. Hỏi có tất cả bao nhiêu hình vuông (kể cả các hình vuông ghép từ nhiều ô nhỏ)?`, ans, `Đếm theo kích thước: ${w === 2 ? "4 hình 1 × 1 và 1 hình 2 × 2" : w === 3 ? "9 hình 1 × 1, 4 hình 2 × 2 và 1 hình 3 × 3" : "16 hình 1 × 1, 9 hình 2 × 2, 4 hình 3 × 3 và 1 hình 4 × 4"}; tổng ${ans} hình.`, { unit: "hình vuông" }); },
    () => input(`Hàng có ${hh} bạn. ${n1} đứng thứ ${t + 1} tính từ đầu hàng. Hỏi ${n1} đứng thứ mấy tính từ cuối hàng?`, hh - t, `Phía trước ${n1} có ${t} bạn nên phía sau có ${hh} − ${t + 1} = ${hh - t - 1} bạn; ${n1} đứng thứ ${hh - t - 1} + 1 = ${hh - t} từ cuối hàng.`),
    () => input(`Người ta trồng cây dọc một cạnh đường dài ${per * mm} m, cây đầu tiên ở đầu đường và cây cuối cùng ở cuối đường, hai cây liền nhau cách nhau ${per} m. Cần trồng bao nhiêu cây?`, mm + 1, `Số khoảng cách: ${per * mm} : ${per} = ${mm}; số cây nhiều hơn số khoảng cách 1: ${mm} + 1 = ${mm + 1}`, { unit: "cây" }),
    () => input(`Người ta trồng cây dọc một cạnh đường dài ${per * mm} m, hai cây liền nhau cách nhau ${per} m, hai đầu đường đều không trồng cây. Cần trồng bao nhiêu cây?`, mm - 1, `Số khoảng cách: ${per * mm} : ${per} = ${mm}; vì hai đầu không trồng nên số cây ít hơn số khoảng cách 1: ${mm} − 1 = ${mm - 1}`, { unit: "cây" }),
    () => input(`Viết liền các số từ 1 đến ${n10}. Hỏi đã dùng bao nhiêu chữ số?`, 9 + 2 * (n10 - 9), `Từ 1 đến 9 có 9 số, mỗi số 1 chữ số: 9 chữ số; từ 10 đến ${n10} có ${n10 - 9} số, mỗi số 2 chữ số: ${2 * (n10 - 9)} chữ số; tất cả ${9 + 2 * (n10 - 9)} chữ số.`),
    () => input(`Số lớn nhất có bốn chữ số mà tổng các chữ số bằng ${S} là số nào?`, digit(S),     `Chọn chữ số hàng nghìn lớn nhất có thể (không quá 9), rồi lần lượt các hàng sau, sao cho tổng đúng bằng ${S}: ${String(digit(S)).split("").join(" + ")} = ${S}. Số cần tìm: ${N(digit(S))}.`),
        () => input(`Số bé nhất có bốn chữ số mà tổng các chữ số bằng ${S} là số nào?`, digitMin(S), `Hàng nghìn bé nhất nhưng ít nhất bằng 1; các hàng bên phải chọn chữ số lớn nhất có thể (tính từ hàng đơn vị): ${String(digitMin(S)).split("").join(" + ")} = ${S}. Số cần tìm: ${N(digitMin(S))}.`),
    () => input(`Có bao nhiêu số có ba chữ số mà chữ số hàng trăm là ${k + 4}?`, 100, `Các số từ ${(k + 4) * 100} đến ${(k + 4) * 100 + 99}: có 100 số.`, { unit: "số" }),
    () => input(`Có bao nhiêu số có hai chữ số?`, 90, `Từ 10 đến 99 có 99 − 10 + 1 = 90 số.`, { unit: "số" })
  );
}

MATH.grades[3] = { topics: [
  { id: "bang-nhan-chia", name: "Bảng nhân, bảng chia 6–9", icon: "✖️", adv: false, desc: "Nhân, chia trong bảng 6, 7, 8, 9 và ôn bảng 2–5", gen: tableQ },
  { id: "gap-giam-so-lan", name: "Gấp, giảm và so sánh số lần", icon: "🔁", adv: false, desc: "Gấp một số lên nhiều lần, giảm đi một số lần, số lớn gấp mấy lần số bé", gen: timesQ },
  { id: "nhan-chia-nhieu-chu-so", name: "Nhân, chia số có nhiều chữ số", icon: "🧮", adv: false, desc: "Nhân, chia số có hai, ba, bốn chữ số với số có một chữ số", gen: mulDivQ },
  { id: "chia-co-du", name: "Phép chia có dư", icon: "➗", adv: false, desc: "Tìm thương và số dư của phép chia", gen: remQ },
  { id: "bieu-thuc", name: "Biểu thức số", icon: "🧩", adv: false, desc: "Tính giá trị biểu thức có và không có dấu ngoặc", gen: exprQ },
  { id: "so-den-100000", name: "Các số đến 100 000", icon: "🔢", adv: false, desc: "Đọc, viết, so sánh, cấu tạo số và làm tròn số", gen: numQ },
  { id: "cong-tru-100000", name: "Cộng, trừ trong phạm vi 100 000", icon: "➕", adv: false, desc: "Cộng, trừ các số có bốn, năm chữ số", gen: addSubQ },
  { id: "don-vi-do-tien", name: "Đơn vị đo và tiền Việt Nam", icon: "📏", adv: false, desc: "mm, cm, dm, m, km, g, kg, ml, l, °C và tiền Việt Nam", gen: unitQ },
  { id: "chu-vi-dien-tich", name: "Chu vi và diện tích", icon: "🟦", adv: false, desc: "Chu vi, diện tích hình chữ nhật và hình vuông", gen: areaQ },
  { id: "goc-hinh-hoc", name: "Góc, hình tròn và hình khối", icon: "📐", adv: false, desc: "Góc vuông, hình tròn, trung điểm, khối lập phương", gen: geoQ },
  { id: "thoi-gian", name: "Thời gian", icon: "⏰", adv: false, desc: "Phút, giờ, ngày, tháng và xem đồng hồ", gen: timeQ },
  { id: "thong-ke-kha-nang", name: "Thống kê và khả năng", icon: "📊", adv: false, desc: "Đọc bảng số liệu, chắc chắn, có thể, không thể", gen: statQ },
  { id: "toan-loi-van", name: "Bài toán có lời văn", icon: "📖", adv: false, desc: "Giải bài toán có hai bước tính", gen: wordQ },
  { id: "tim-x", name: "Tìm x nhiều dạng", icon: "❓", adv: true, desc: "Tìm thành phần chưa biết trong các phép tính", gen: findXQ },
  { id: "rut-ve-don-vi", name: "Bài toán rút về đơn vị", icon: "🎯", adv: true, desc: "Tìm giá trị một đơn vị rồi tính tiếp", gen: unitaryQ },
  { id: "gap-hon-kem", name: "Gấp lần, nhiều hơn, ít hơn", icon: "⚖️", adv: true, desc: "Bài toán kết hợp gấp, giảm, nhiều hơn, ít hơn", gen: timesMoreQ },
  { id: "quy-luat-day-so", name: "Quy luật dãy số", icon: "🔗", adv: true, desc: "Tìm quy luật và số tiếp theo của dãy số", gen: patternQ },
  { id: "chu-vi-dien-tich-nang-cao", name: "Chu vi, diện tích nâng cao", icon: "🧱", adv: true, desc: "Ghép hình, cắt hình, tìm cạnh khi biết chu vi hoặc diện tích", gen: areaAdvQ },
  { id: "tinh-kheo-suy-luan", name: "Tính khéo, tuổi và suy luận", icon: "🧠", adv: true, desc: "Tính nhanh, bài toán tuổi, đếm hình, trồng cây", gen: brainQ }
] };
})();
