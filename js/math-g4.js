/* Toán lớp 4 – bám chương trình GDPT 2018 (Kết nối tri thức với cuộc sống) */
(function () {
const { rnd, pick, shuffle, fmt, f, choice, input, numChoice, near, names, rep, gcd, lcm, simplify } = MATH.u;

const DIG = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
function readGroup(n, full) {
  const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10, p = [];
  if (h > 0 || full) p.push(DIG[h] + " trăm");
  if (t === 0) { if (o > 0) p.push((h > 0 || full) ? "linh " + DIG[o] : DIG[o]); }
  else if (t === 1) p.push("mười" + (o === 0 ? "" : o === 5 ? " lăm" : " " + DIG[o]));
  else p.push(DIG[t] + " mươi" + (o === 0 ? "" : o === 1 ? " mốt" : o === 5 ? " lăm" : " " + DIG[o]));
  return p.join(" ");
}
function readNum(n) {
  const g = [Math.floor(n / 1e6), Math.floor(n / 1e3) % 1000, n % 1000], lab = ["triệu", "nghìn", ""];
  const first = g.findIndex((x) => x > 0), out = [];
  for (let i = 0; i < 3; i++) if (g[i] > 0) out.push((readGroup(g[i], i > first) + " " + lab[i]).trim());
  return out.join(" ");
}
function bigNum(a, b) {
  const d = rnd(a, b);
  let s = String(rnd(1, 9));
  for (let i = 1; i < d; i++) s += Math.random() < 0.2 ? "0" : String(rnd(0, 9));
  return Number(s);
}
const fr = (n, d) => { const [a, b] = simplify(n, d); return b === 1 ? String(a) : f(a, b); };
const cmpSym = (x, y) => (x < y ? "<" : x > y ? ">" : "=");
const cmpQ = (text, x, y, explain) =>
  choice(text, cmpSym(x, y), ["<", ">", "="].filter((s) => s !== cmpSym(x, y)), explain);
const distinct = (n, lo, hi) => { const s = new Set(); while (s.size < n) s.add(rnd(lo, hi)); return [...s]; };
const LET = "ABCDEGHKLMNPQRSTUVXY".split("");
const letters = (n) => shuffle(LET).slice(0, n);
const coprime = (maxD, minD = 2) => {
  for (;;) { const d = rnd(minD, maxD), n = rnd(1, d - 1); if (gcd(n, d) === 1) return [n, d]; }
};
function mulSteps(a, b) {
  const parts = [[100, Math.floor(b / 100)], [10, Math.floor(b / 10) % 10], [1, b % 10]].filter((p) => p[1] > 0).map((p) => [p[0] * p[1], p[0]]);
  const prods = parts.map(([v]) => a * v);
  return `Nhân ${fmt(a)} lần lượt với ${parts.map(([v]) => v).join(", ")}: ${parts.map(([v], i) => `${fmt(a)} × ${v} = ${fmt(prods[i])}`).join("; ")}. Cộng các tích riêng: ${prods.map(fmt).join(" + ")} = ${fmt(a * b)}.`;
}
const joinAnd = (arr) => (arr.length > 1 ? arr.slice(0, -1).join(", ") + " và " + arr[arr.length - 1] : arr[0]);

const PLACES = [[1e6, "triệu"], [1e5, "trăm nghìn"], [1e4, "chục nghìn"], [1e3, "nghìn"], [100, "trăm"], [10, "chục"], [1, "đơn vị"]];
const HANG = ["đơn vị", "chục", "trăm", "nghìn", "chục nghìn", "trăm nghìn", "triệu"];

const T = [];

/* ================= CƠ BẢN ================= */

T.push({ id: "so-den-lop-trieu", name: "Số đến lớp triệu", icon: "🔢", adv: false, desc: "Đọc, viết, so sánh, làm tròn số lớn", gen() {
  const k = rnd(0, 7);
  if (k === 0) {
    const n = bigNum(5, 9), s = String(n), reads = new Set([readNum(n)]), wrong = [];
    for (let t = 0; t < 200 && wrong.length < 3; t++) {
      const i = rnd(1, s.length - 1), c = String(rnd(0, 9));
      const m = Number(s.slice(0, i) + c + s.slice(i + 1));
      const r = readNum(m);
      if (m !== n && m >= 10000 && !reads.has(r)) { reads.add(r); wrong.push(r); }
    }
    return choice(`Số ${fmt(n)} đọc là:`, readNum(n), wrong, `Đọc từng lớp từ trái sang phải: ${readNum(n)}.`);
  }
  if (k === 1) {
    const n = bigNum(5, 9);
    return input(`Viết số: "${readNum(n)}".`, n, `Viết lần lượt từng lớp: ${fmt(n)}.`);
  }
  if (k === 2) {
    const idx = shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, rnd(3, 5)).sort((a, b) => a - b);
    let n = 0;
    const parts = idx.map((i) => { const d = rnd(1, 9); n += d * PLACES[i][0]; return `${d} ${PLACES[i][1]}`; });
    return input(`Số gồm ${joinAnd(parts)}. Số đó viết là:`, n, `Các hàng không nhắc tới là chữ số 0, nên số đó là ${fmt(n)}.`);
  }
  if (k === 3) {
    const ds = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    if (ds[0] === 0) { const j = ds.findIndex((x) => x > 0); [ds[0], ds[j]] = [ds[j], ds[0]]; }
    const len = rnd(5, 7), arr = ds.slice(0, len), n = Number(arr.join(""));
    const i = rnd(0, len - 1);
    if (arr[i] === 0) return this.gen();
    const pos = len - 1 - i, d = arr[i];
    if (Math.random() < 0.5) return input(`Trong số ${fmt(n)}, chữ số ${d} có giá trị bằng bao nhiêu?`, d * 10 ** pos, `Chữ số ${d} ở hàng ${HANG[pos]} nên có giá trị ${fmt(d * 10 ** pos)}.`);
    const w = shuffle(HANG.filter((h) => h !== HANG[pos])).slice(0, 3);
    return choice(`Trong số ${fmt(n)}, chữ số ${d} thuộc hàng nào?`, HANG[pos], w, `Chữ số ${d} ở hàng ${HANG[pos]}.`);
  }
  if (k === 4) {
    const d = rnd(5, 8), lo = 10 ** (d - 1), hi = 10 ** d - 1;
    const arr = distinct(4, lo, hi), big = Math.random() < 0.5;
    const ans = big ? Math.max(...arr) : Math.min(...arr);
    return choice(`Số nào ${big ? "lớn" : "bé"} nhất trong các số sau?`, ans, arr.filter((x) => x !== ans), `So sánh từ hàng cao nhất: số ${big ? "lớn" : "bé"} nhất là ${fmt(ans)}.`);
  }
  if (k === 5) {
    const d = rnd(5, 8), a = rnd(10 ** (d - 1), 10 ** d - 1);
    let b = a;
    if (Math.random() > 0.15) { const s = String(a), i = rnd(1, d - 1); b = Number(s.slice(0, i) + String((Number(s[i]) + rnd(1, 9)) % 10) + s.slice(i + 1)); }
    return cmpQ(`Điền dấu >, <, = thích hợp vào chỗ chấm:\n${fmt(a)} … ${fmt(b)}`, a, b, `So sánh từng hàng từ trái sang phải.`);
  }
  if (k === 6) {
    const e = rnd(1, 5), p = 10 ** e, n = bigNum(e + 2, 9), r = Math.floor((n + p / 2) / p) * p;
    const nm = ["chục", "trăm", "nghìn", "chục nghìn", "trăm nghìn"][e - 1];
    return input(`Làm tròn số ${fmt(n)} đến hàng ${nm}.`, r, `Nhìn chữ số ngay bên phải hàng ${nm}: từ 5 trở lên thì làm tròn lên, dưới 5 thì giữ nguyên. Kết quả ${fmt(r)}.`);
  }
  const m = rnd(1, 99), th = rnd(0, 999), dv = rnd(0, 999);
  if (th + dv === 0) return this.gen();
  const n = m * 1e6 + th * 1e3 + dv;
  const parts = [`${m} triệu`];
  if (th) parts.push(`${th} nghìn`);
  if (dv) parts.push(`${dv} đơn vị`);
  return input(`Số gồm ${joinAnd(parts)}. Số đó viết là:`, n, `${fmt(n)}.`);
} });

T.push({ id: "day-so-chan-le", name: "Dãy số tự nhiên, số chẵn, số lẻ", icon: "🔟", adv: false, desc: "Liền trước, liền sau, số chẵn lẻ, đếm số", gen() {
  const k = rnd(0, 6);
  if (k === 0) {
    const n = rnd(1000, 9999999);
    return Math.random() < 0.5
      ? input(`Số liền sau của số ${fmt(n)} là số nào?`, n + 1, `${fmt(n)} + 1 = ${fmt(n + 1)}.`)
      : input(`Số liền trước của số ${fmt(n)} là số nào?`, n - 1, `${fmt(n)} − 1 = ${fmt(n - 1)}.`);
  }
  if (k === 1) {
    const n = rnd(100, 99999), ev = n % 2 === 0;
    const o = pick([
      ["Số chẵn nhỏ nhất lớn hơn", ev ? n + 2 : n + 1],
      ["Số lẻ lớn nhất nhỏ hơn", ev ? n - 1 : n - 2],
      ["Số chẵn lớn nhất nhỏ hơn", ev ? n - 2 : n - 1],
      ["Số lẻ nhỏ nhất lớn hơn", ev ? n + 1 : n + 2],
    ]);
    return input(`${o[0]} ${fmt(n)} là số nào?`, o[1], `Hai số chẵn (hoặc hai số lẻ) liên tiếp hơn kém nhau 2 đơn vị.`);
  }
  if (k === 2) {
    const c = rnd(2, 7), P = 10 ** c, Q = 10 ** (c - 1);
    const o = pick([
      [`Số tự nhiên lớn nhất có ${c} chữ số`, P - 1], [`Số tự nhiên bé nhất có ${c} chữ số`, Q],
      [`Số chẵn lớn nhất có ${c} chữ số`, P - 2], [`Số chẵn bé nhất có ${c} chữ số`, Q],
      [`Số lẻ lớn nhất có ${c} chữ số`, P - 1], [`Số lẻ bé nhất có ${c} chữ số`, Q + 1],
      [`Số bé nhất có ${c} chữ số khác nhau`, Number(("10" + "23456789").slice(0, c))],
      [`Số lớn nhất có ${c} chữ số khác nhau`, Number("9876543210".slice(0, c))],
    ]);
    return input(`${o[0]} là số nào?`, o[1], `Số cần tìm là ${fmt(o[1])}.`);
  }
  if (k === 3) {
    const t = rnd(0, 2);
    if (t === 0) {
      const a = rnd(1, 5000), b = a + rnd(20, 3000);
      return input(`Từ ${fmt(a)} đến ${fmt(b)} (kể cả hai số đó) có bao nhiêu số tự nhiên?`, b - a + 1, `(${fmt(b)} − ${fmt(a)}) + 1 = ${fmt(b - a + 1)}.`);
    }
    const a = 2 * rnd(0, 500) + (t === 2 ? 1 : 0), b = a + 2 * rnd(5, 600), w = t === 2 ? "lẻ" : "chẵn";
    return input(`Có bao nhiêu số ${w} từ ${fmt(a)} đến ${fmt(b)} (kể cả hai số đó)?`, (b - a) / 2 + 1, `(${fmt(b)} − ${fmt(a)}) : 2 + 1 = ${fmt((b - a) / 2 + 1)}.`);
  }
  if (k === 4) {
    const t = rnd(0, 2);
    if (t === 2) {
      const a = rnd(10, 5000), s = 2 * a + 1;
      return input(`Tổng của hai số tự nhiên liên tiếp là ${fmt(s)}. Số lớn trong hai số đó là số nào?`, a + 1, `Số bé là (${fmt(s)} − 1) : 2 = ${fmt(a)}, số lớn là ${fmt(a + 1)}.`);
    }
    const x = 2 * rnd(5, 300) + t, w = t ? "lẻ" : "chẵn", big = Math.random() < 0.5;
    return input(`Tổng của ba số ${w} liên tiếp là ${fmt(3 * x)}. Số ${big ? "lớn" : "bé"} nhất trong ba số đó là số nào?`, big ? x + 2 : x - 2,
      `Số ở giữa là ${fmt(3 * x)} : 3 = ${fmt(x)}; số lớn nhất ${fmt(x + 2)}, số bé nhất ${fmt(x - 2)}.`);
  }
  if (k === 5) {
    const wantEven = Math.random() < 0.5, nums = new Set();
    const target = rnd(1000, 9999), tgt = wantEven ? target - (target % 2) : target - (target % 2) + 1;
    nums.add(tgt);
    while (nums.size < 4) { const x = rnd(1000, 9999); if ((x % 2 === 0) !== wantEven) nums.add(x); }
    return choice(`Số nào dưới đây là số ${wantEven ? "chẵn" : "lẻ"}?`, tgt, [...nums].filter((x) => x !== tgt),
      `Số ${wantEven ? "chẵn" : "lẻ"} có chữ số tận cùng là ${wantEven ? "0, 2, 4, 6, 8" : "1, 3, 5, 7, 9"}.`);
  }
  const d = pick([2, 3, 5, 10, 20, 50, 100]), up = Math.random() < 0.7;
  const a = up ? rnd(1, 300) : d * 6 + rnd(1, 300);
  const seq = [0, 1, 2, 3, 4].map((i) => a + (up ? i : -i) * d), ans = a + (up ? 5 : -5) * d;
  return input(`Tìm số tiếp theo của dãy số: ${seq.map(fmt).join(", ")}, …`, ans, `Mỗi số ${up ? "hơn" : "kém"} số liền trước ${d} đơn vị nên số tiếp theo là ${fmt(ans)}.`);
} });

T.push({ id: "cong-tru-nhieu-chu-so", name: "Cộng, trừ các số nhiều chữ số", icon: "➕", adv: false, desc: "Cộng, trừ số đến lớp triệu và bài toán có lời văn", gen() {
  const k = rnd(0, 5);
  if (k === 0) { const a = rnd(10000, 999999), b = rnd(10000, 999999); return input(`Tính: ${fmt(a)} + ${fmt(b)} = ?`, a + b,   `Đặt tính thẳng hàng rồi cộng từ phải sang trái, nhớ khi tổng của một hàng từ 10 trở lên: ${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}.`); }
    if (k === 1) { const a = rnd(100000, 9999999), b = rnd(10000, a - 1000); return input(`Tính: ${fmt(a)} − ${fmt(b)} = ?`, a - b, `Đặt tính thẳng hàng rồi trừ từ phải sang trái, mượn khi chữ số trên bé hơn chữ số dưới: ${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}.`); }
  if (k === 2) {
    const a = rnd(10000, 500000), b = rnd(10000, 500000), c = rnd(1000, Math.min(a + b - 1, 900000));
    return input(`Tính: ${fmt(a)} + ${fmt(b)} − ${fmt(c)} = ?`, a + b - c, `Làm từ trái sang phải: ${fmt(a + b)} − ${fmt(c)} = ${fmt(a + b - c)}.`);
  }
  if (k === 3) {
    const t = rnd(0, 3), b = rnd(1000, 90000), c = b + rnd(1000, 900000);
    if (t === 0) return input(`Số nào cộng với ${fmt(b)} thì được ${fmt(c)}?`, c - b, `${fmt(c)} − ${fmt(b)} = ${fmt(c - b)}.`);
    if (t === 1) return input(`Số nào trừ đi ${fmt(b)} thì được ${fmt(c)}?`, c + b, `Số bị trừ = hiệu + số trừ = ${fmt(c)} + ${fmt(b)} = ${fmt(c + b)}.`);
    if (t === 2) return input(`Số nào bị ${fmt(c)} trừ đi thì được ${fmt(b)}?`, c - b, `Số trừ = số bị trừ − hiệu = ${fmt(c)} − ${fmt(b)} = ${fmt(c - b)}.`);
    return input(`Tìm số hạng chưa biết: ${fmt(b)} + ? = ${fmt(c)}`, c - b, `Số hạng chưa biết = tổng − số hạng đã biết = ${fmt(c - b)}.`);
  }
  if (k === 4) {
    const t = rnd(0, 3);
    if (t === 0) { const a = rnd(10000, 90000), b = rnd(1000, 9000); return input(`Tháng Một cửa hàng bán được ${fmt(a)} kg gạo, tháng Hai bán nhiều hơn tháng Một ${fmt(b)} kg. Cả hai tháng cửa hàng bán được bao nhiêu ki-lô-gam gạo?`, 2 * a + b, `Tháng Hai bán ${fmt(a + b)} kg. Cả hai tháng: ${fmt(a)} + ${fmt(a + b)} = ${fmt(2 * a + b)}.`, { unit: "kg" }); }
    if (t === 1) { const b = rnd(1000, 9000), a = rnd(20000, 90000); return input(`Xã A có ${fmt(a)} người, xã B có ít hơn xã A ${fmt(b)} người. Cả hai xã có bao nhiêu người?`, 2 * a - b, `Xã B có ${fmt(a - b)} người. Cả hai xã: ${fmt(a)} + ${fmt(a - b)} = ${fmt(2 * a - b)}.`, { unit: "người" }); }
    if (t === 2) { const a = rnd(20000, 90000), b = rnd(1000, 9000), c = rnd(1000, 9000); return input(`Tuần đầu nhà máy làm được ${fmt(a)} sản phẩm. Tuần hai làm nhiều hơn tuần đầu ${fmt(b)} sản phẩm. Tuần ba làm ít hơn tuần hai ${fmt(c)} sản phẩm. Hỏi tuần ba làm được bao nhiêu sản phẩm?`, a + b - c, `Tuần hai: ${fmt(a + b)} sản phẩm. Tuần ba: ${fmt(a + b)} − ${fmt(c)} = ${fmt(a + b - c)}.`, { unit: "sản phẩm" }); }
    const a = rnd(20000, 90000), b = rnd(1000, 9000), c = rnd(1000, 9000);
    return input(`Thư viện có ${fmt(a)} quyển sách. Đã cho mượn ${fmt(b)} quyển, rồi mới nhập thêm ${fmt(c)} quyển. Bây giờ thư viện có bao nhiêu quyển sách?`, a - b + c, `${fmt(a)} − ${fmt(b)} + ${fmt(c)} = ${fmt(a - b + c)}.`, { unit: "quyển" });
  }
  const a = rnd(10000, 999999), b = rnd(10000, 999999), add = Math.random() < 0.5, hi = Math.max(a, b), lo = Math.min(a, b);
  const ans = add ? a + b : hi - lo;
  return numChoice(`Kết quả của phép tính ${add ? `${fmt(a)} + ${fmt(b)}` : `${fmt(hi)} − ${fmt(lo)}`} là:`, ans, `Đặt tính rồi tính: kết quả là ${fmt(ans)}.`, null, { step: pick([10, 100, 1000]), min: 0 });
} });

T.push({ id: "nhan-chia-nhieu-chu-so", name: "Nhân, chia số nhiều chữ số", icon: "✖️", adv: false, desc: "Nhân với số có hai, ba chữ số; chia cho số có một, hai chữ số", gen() {
  const k = rnd(0, 7);
  if (k === 0) { const a = rnd(100, 9999), b = rnd(11, 99);   return input(`Tính: ${fmt(a)} × ${b} = ?`, a * b, mulSteps(a, b)); }
    if (k === 1) { const a = rnd(100, 999), b = rnd(100, 999); return input(`Tính: ${fmt(a)} × ${b} = ?`, a * b, mulSteps(a, b)); }
  if (k === 2) {
    const m = pick([10, 100, 1000]);
    if (Math.random() < 0.5) { const a = rnd(11, 999); return input(`Tính nhẩm: ${fmt(a)} × ${fmt(m)} = ?`, a * m, `Nhân với ${m} thì viết thêm ${String(m).length - 1} chữ số 0 vào bên phải.`); }
    const q = rnd(11, 999); return input(`Tính nhẩm: ${fmt(q * m)} : ${fmt(m)} = ?`, q, `Chia cho ${m} thì bỏ đi ${String(m).length - 1} chữ số 0 ở bên phải.`);
  }
  if (k === 3) { const d = rnd(2, 9), q = rnd(100, 99999); return input(`Tính: ${fmt(q * d)} : ${d} = ?`, q, `Đặt tính rồi chia lần lượt từ trái sang phải: ${fmt(q * d)} : ${d} = ${fmt(q)}. Thử lại: thương × ${d} phải bằng ${fmt(q * d)}.`); }
  if (k === 4) { const d = rnd(11, 99), q = rnd(10, 9999); return input(`Tính: ${fmt(q * d)} : ${d} = ?`, q, `Đặt tính rồi chia từng bước: ước lượng thương, nhân với ${d}, trừ đi rồi hạ chữ số tiếp theo: ${fmt(q * d)} : ${d} = ${fmt(q)}. Thử lại: thương × ${d} phải bằng ${fmt(q * d)}.`); }
  if (k === 5) {
    const d = Math.random() < 0.5 ? rnd(2, 9) : rnd(11, 99), q = rnd(10, 9999), r = rnd(1, d - 1), a = q * d + r;
    return Math.random() < 0.5
      ? input(`Chia ${fmt(a)} cho ${d}. Thương của phép chia là bao nhiêu?`, q, `${fmt(a)} : ${d} = ${fmt(q)} (dư ${r}).`)
      : input(`Chia ${fmt(a)} cho ${d}. Số dư của phép chia là bao nhiêu?`, r, `${fmt(a)} : ${d} = ${fmt(q)} (dư ${r}).`);
  }
  if (k === 6) {
    const t = rnd(0, 3);
    if (t === 0) { const a = rnd(12, 95), b = rnd(12, 48); return input(`Mỗi hộp có ${b} cái bút. Hỏi ${a} hộp như vậy có bao nhiêu cái bút?`, a * b, `${a} × ${b} = ${a * b}.`, { unit: "cái bút" }); }
    if (t === 1) { const c = rnd(12, 40), q = rnd(12, 90); return input(`Một trường có ${fmt(c * q)} quyển vở, chia đều cho ${c} lớp. Mỗi lớp được bao nhiêu quyển vở?`, q, `${fmt(c * q)} : ${c} = ${q}.`, { unit: "quyển" }); }
    if (t === 2) { const a = rnd(120, 480), b = rnd(12, 60); return input(`Một xe tải mỗi chuyến chở ${a} kg gạo. Hỏi ${b} chuyến chở được bao nhiêu ki-lô-gam gạo?`, a * b, `${a} × ${b} = ${fmt(a * b)}.`, { unit: "kg" }); }
    const d = rnd(12, 48), q = rnd(20, 200), r = rnd(1, d - 1);
    return input(`Có ${fmt(q * d + r)} học sinh xếp thành các hàng, mỗi hàng ${d} bạn. Xếp được nhiều nhất bao nhiêu hàng đầy đủ?`, q, `${fmt(q * d + r)} : ${d} = ${q} (dư ${r}), nên xếp được ${q} hàng đầy đủ.`, { unit: "hàng" });
  }
  const a = rnd(11, 999), b = rnd(11, 99), ans = a * b;
  return numChoice(`Kết quả của phép tính ${a} × ${b} là:`, ans, mulSteps(a, b), null, { step: pick([10, 100, a]), min: 1 });
} });

T.push({ id: "tinh-chat-bieu-thuc", name: "Tính chất phép tính và biểu thức", icon: "🧮", adv: false, desc: "Thứ tự thực hiện phép tính, biểu thức, tính chất giao hoán, kết hợp, phân phối", gen() {
  const k = rnd(0, 4);
  if (k === 0) {
    const t = rnd(0, 6), a = rnd(2, 20), b = rnd(2, 12), c = rnd(2, 12), d = rnd(2, 12), q = rnd(2, 12);
    let e, v, ex;
    if (t === 0) { e = `${a} + ${b} × ${c}`; v = a + b * c; ex = `Nhân trước, cộng sau: ${b} × ${c} = ${b * c}, rồi ${a} + ${b * c} = ${v}.`; }
    else if (t === 1) { const cc = rnd(1, a * b - 1); e = `${a} × ${b} − ${cc}`; v = a * b - cc; ex = `Nhân trước, trừ sau: ${a * b} − ${cc} = ${v}.`; }
    else if (t === 2) { e = `(${a} + ${b}) × ${c}`; v = (a + b) * c; ex = `Làm trong ngoặc trước: ${a + b} × ${c} = ${v}.`; }
    else if (t === 3) { const aa = q + rnd(1, 30); e = `${aa} − ${b * q} : ${b} `.trim(); v = aa - q; ex = `Chia trước, trừ sau: ${b * q} : ${b} = ${q}, rồi ${aa} − ${q} = ${v}.`; }
    else if (t === 4) { e = `${a} × ${b} + ${c} × ${d}`; v = a * b + c * d; ex = `Tính các tích trước: ${a * b} + ${c * d} = ${v}.`; }
    else if (t === 5) { const s = rnd(2, 40); e = `(${s + c * q} − ${s}) : ${c}`; v = q; ex = `Làm trong ngoặc trước: ${c * q} : ${c} = ${q}.`; }
    else { e = `${b * q} : ${b} + ${c} × ${d}`; v = q + c * d; ex = `Chia và nhân trước, cộng sau: ${q} + ${c * d} = ${v}.`; }
    return input(`Tính giá trị của biểu thức: ${e}`, v, ex);
  }
  if (k === 1) {
    const m = rnd(5, 12), n = rnd(1, 5);
    const o = pick([
      ["m × n + 15", m * n + 15], ["(m + n) × 6", (m + n) * 6], ["m × 8 − n × 3", m * 8 - n * 3],
      ["m × m + n", m * m + n], ["(m − n) × (m + n)", (m - n) * (m + n)], ["m × 5 + n × 7", m * 5 + n * 7],
    ]);
    return input(`Tính giá trị của biểu thức ${o[0]} với m = ${m} và n = ${n}.`, o[1], `Thay m = ${m}, n = ${n} rồi tính theo thứ tự các phép tính: kết quả ${o[1]}.`);
  }
  if (k === 2) {
    const a = rnd(2, 99), b = rnd(2, 99), c = rnd(2, 99), t = rnd(0, 6);
    const o = [
      [`${a} + ${b} = ${b} + ?`, a], [`${a} × ${b} = ${b} × ?`, a],
      [`(${a} + ${b}) + ${c} = ${a} + (${b} + ?)`, c], [`${a} × (${b} + ${c}) = ${a} × ${b} + ${a} × ?`, c],
      [`(${a} × ${b}) × ${c} = ${a} × (${b} × ?)`, c], [`${a} × ${b} + ${a} × ${c} = ${a} × (${b} + ?)`, c],
      [`${a + b + c} × ${a} − ${a + b} × ${a} = ${a} × ?`, c],
    ][t];
    return input(`Điền số thích hợp vào dấu ?:\n${o[0]}`, o[1],     `${["Tính chất giao hoán của phép cộng: đổi chỗ hai số hạng thì tổng không đổi.", "Tính chất giao hoán của phép nhân: đổi chỗ hai thừa số thì tích không đổi.", "Tính chất kết hợp của phép cộng: cộng số thứ nhất với tổng hai số sau cũng được kết quả như cộng hai số đầu rồi cộng số thứ ba.", "Một số nhân với một tổng bằng tổng các tích của số đó với từng số hạng.", "Tính chất kết hợp của phép nhân: nhân hai thừa số đầu rồi nhân với số thứ ba cũng bằng nhân số thứ nhất với tích hai số sau.", "Đưa thừa số chung ra ngoài: a × b + a × c = a × (b + c).", "Đưa thừa số chung ra ngoài: hiệu của hai tích có cùng một thừa số bằng thừa số đó nhân với hiệu hai số còn lại."][t]} Số cần điền là ${o[1]}.`);
  }
  if (k === 3) {
    const a = rnd(2, 15), b = rnd(2, 15), c = rnd(2, 15), d = rnd(2, 15), t = rnd(0, 3);
    let e1, v1, e2, v2;
    if (t === 0) { e1 = `(${a} + ${b}) × ${c}`; v1 = (a + b) * c; e2 = `${a} × ${c} + ${b} × ${c}`; v2 = a * c + b * c; }
    else if (t === 1) { e1 = `${a} × ${b} + ${c}`; v1 = a * b + c; e2 = `${a} × (${b} + ${c})`; v2 = a * (b + c); }
    else if (t === 2) { e1 = `${a} + ${b} × ${c}`; v1 = a + b * c; e2 = `(${a} + ${b}) × ${c}`; v2 = (a + b) * c; }
    else { e1 = `${a} × ${b} − ${c}`; v1 = a * b - c; e2 = `${a} × ${b} − ${d}`; v2 = a * b - d; if (v1 <= 0 || v2 <= 0) return this.gen(); }
    return cmpQ(`Điền dấu >, <, = thích hợp vào chỗ chấm:\n${e1} … ${e2}`, v1, v2, `${e1} = ${v1}; ${e2} = ${v2}.`);
  }
  if (Math.random() < 0.5) {
    const a = rnd(2, 8), b = rnd(5, 25), c = rnd(2, 8), d = rnd(5, 25);
    return input(`Mẹ mua ${a} quyển vở, mỗi quyển giá ${b} nghìn đồng và ${c} cái bút, mỗi cái giá ${d} nghìn đồng. Mẹ phải trả tất cả bao nhiêu nghìn đồng?`, a * b + c * d, `${a} × ${b} + ${c} × ${d} = ${a * b} + ${c * d} = ${a * b + c * d}.`, { unit: "nghìn đồng" });
  }
  const a = rnd(2, 5), b = rnd(5, 12), c = rnd(2, 5), d = rnd(5, 12), s = a * b + c * d;
  const pay = Math.ceil((s + 1) / 50) * 50;
  return input(`Lan mua ${a} gói bánh, mỗi gói ${b} nghìn đồng và ${c} chai nước, mỗi chai ${d} nghìn đồng. Lan đưa cô bán hàng ${pay} nghìn đồng. Cô phải trả lại Lan bao nhiêu nghìn đồng?`, pay - s, `Tiền mua hàng: ${a} × ${b} + ${c} × ${d} = ${s}. Tiền trả lại: ${pay} − ${s} = ${pay - s}.`, { unit: "nghìn đồng" });
} });

const MASS = [["kg", 1], ["yến", 10], ["tạ", 100], ["tấn", 1000]];
const AREA = [["mm²", 1], ["cm²", 100], ["dm²", 10000], ["m²", 1000000]];
function convert(list) {
  for (;;) {
    const A = pick(list), B = pick(list);
    if (A === B || Math.max(A[1], B[1]) / Math.min(A[1], B[1]) > 10000) continue;
    let v, ans;
    if (A[1] > B[1]) { v = rnd(2, 40); ans = v * A[1] / B[1]; } else { ans = rnd(2, 40); v = ans * B[1] / A[1]; }
    return input(`${fmt(v)} ${A[0]} = ? ${B[0]}`, ans, `1 ${A[1] > B[1] ? A[0] : B[0]} = ${fmt(Math.max(A[1], B[1]) / Math.min(A[1], B[1]))} ${A[1] > B[1] ? B[0] : A[0]}, nên ${fmt(v)} ${A[0]} = ${fmt(ans)} ${B[0]}.`, { unit: B[0] });
  }
}

T.push({ id: "don-vi-do", name: "Đơn vị đo", icon: "⚖️", adv: false, desc: "Yến, tạ, tấn, giây, thế kỷ, m², dm², cm², mm²", gen() {
  const k = rnd(0, 7);
  if (k === 0 || k === 1) return convert(MASS);
  if (k === 2 || k === 3) return convert(AREA);
  if (k === 4) {
    const t = rnd(0, 6), a = rnd(1, 9), b = rnd(1, 9), s = rnd(1, 59);
    if (t === 0) return input(`${a} tạ ${b} yến = ? kg`, a * 100 + b * 10, `${a} tạ = ${a * 100} kg, ${b} yến = ${b * 10} kg.`, { unit: "kg" });
    if (t === 1) return input(`${a} tấn ${b} tạ = ? kg`, a * 1000 + b * 100, `${a} tấn = ${a * 1000} kg, ${b} tạ = ${b * 100} kg.`, { unit: "kg" });
    if (t === 2) return input(`${a} phút ${s} giây = ? giây`, a * 60 + s, `${a} phút = ${a * 60} giây.`, { unit: "giây" });
    if (t === 3) return input(`${a} giờ ${s} phút = ? phút`, a * 60 + s, `${a} giờ = ${a * 60} phút.`, { unit: "phút" });
    if (t === 4) return input(`${a} m² ${s} dm² = ? dm²`, a * 100 + s, `${a} m² = ${a * 100} dm².`, { unit: "dm²" });
    if (t === 5) return input(`${a} dm² ${s} cm² = ? cm²`, a * 100 + s, `${a} dm² = ${a * 100} cm².`, { unit: "cm²" });
    return input(`${a} cm² ${s} mm² = ? mm²`, a * 100 + s, `${a} cm² = ${a * 100} mm².`, { unit: "mm²" });
  }
  if (k === 5) {
    const t = rnd(0, 6), a = rnd(2, 30);
    if (t === 0) return input(`${a} phút = ? giây`, a * 60, `1 phút = 60 giây.`, { unit: "giây" });
    if (t === 1) return input(`${a} giờ = ? phút`, a * 60, `1 giờ = 60 phút.`, { unit: "phút" });
    if (t === 2) return input(`${a} thế kỷ = ? năm`, a * 100, `1 thế kỷ = 100 năm.`, { unit: "năm" });
    if (t === 3) return input(`${a * 100} năm = ? thế kỷ`, a, `100 năm = 1 thế kỷ.`, { unit: "thế kỷ" });
    if (t === 4) return input(`${a} ngày = ? giờ`, a * 24, `1 ngày = 24 giờ.`, { unit: "giờ" });
    const o = pick([["{1/2} phút", 30, "giây"], ["{1/4} phút", 15, "giây"], ["{1/4} giờ", 15, "phút"], ["{1/2} giờ", 30, "phút"], ["{1/3} giờ", 20, "phút"], ["{1/5} giờ", 12, "phút"], ["{1/6} giờ", 10, "phút"], ["{1/2} thế kỷ", 50, "năm"], ["{1/4} thế kỷ", 25, "năm"], ["{1/10} thế kỷ", 10, "năm"]]);
    return input(`${o[0]} = ? ${o[2]}`, o[1], `Lấy đơn vị lớn chia cho mẫu số: kết quả ${o[1]} ${o[2]}.`, { unit: o[2] });
  }
  if (k === 6) {
    const t = rnd(0, 2);
    if (t === 0) { const y = rnd(1001, 2024); if (y % 100 === 0) return this.gen(); return input(`Năm ${y} thuộc thế kỷ thứ mấy?`, Math.ceil(y / 100), `Thế kỷ thứ ${Math.ceil(y / 100)} gồm các năm từ ${(Math.ceil(y / 100) - 1) * 100 + 1} đến ${Math.ceil(y / 100) * 100}.`); }
    const c = rnd(5, 20);
    if (t === 1) return input(`Thế kỷ thứ ${c} bắt đầu từ năm nào?`, (c - 1) * 100 + 1, `Thế kỷ thứ ${c} bắt đầu từ năm ${(c - 1) * 100 + 1}.`);
    return input(`Thế kỷ thứ ${c} kết thúc ở năm nào?`, c * 100, `Thế kỷ thứ ${c} kết thúc ở năm ${c * 100}.`);
  }
  const A = pick(MASS), B = pick(MASS);
  if (A === B) return this.gen();
  const v1 = rnd(2, 30), g1 = v1 * A[1];
  const v2 = g1 % B[1] === 0 && Math.random() < 0.4 ? g1 / B[1] : rnd(2, 60), g2 = v2 * B[1];
  return cmpQ(`Điền dấu >, <, = thích hợp vào chỗ chấm:\n${v1} ${A[0]} … ${v2} ${B[0]}`, g1, g2, `Đổi cả hai về ki-lô-gam: ${fmt(g1)} kg và ${fmt(g2)} kg.`);
} });

T.push({ id: "goc-vuong-goc-song-song", name: "Góc và hai đường thẳng", icon: "📐", adv: false, desc: "Góc nhọn, tù, bẹt; vuông góc, song song", gen() {
  const k = rnd(0, 7);
  const V = pick(["O", "A", "M", "I", "K"]), [x, y, z] = shuffle(["x", "y", "z", "t", "m", "n", "p", "q"]).slice(0, 3);
  if (k === 0) {
    const t = rnd(0, 3), d = [rnd(10, 89), 90, rnd(91, 179), 180][t], nm = ["góc nhọn", "góc vuông", "góc tù", "góc bẹt"][t];
    return choice(`Góc đỉnh ${V} có số đo ${d}° là góc gì?`, nm, ["góc nhọn", "góc vuông", "góc tù", "góc bẹt"].filter((s) => s !== nm), `${d}° ${t === 0 ? "bé hơn 90°" : t === 1 ? "đúng bằng 90°" : t === 2 ? "lớn hơn 90° và bé hơn 180°" : "đúng bằng 180°"} nên là ${nm}.`);
  }
  if (k === 1) { const a = rnd(20, 160); return input(`Góc bẹt ${x}${V}${y} có tia ${V}${z} nằm giữa hai tia ${V}${x} và ${V}${y}. Biết góc ${x}${V}${z} = ${a}°. Số đo góc ${z}${V}${y} là bao nhiêu độ?`, 180 - a, `Góc bẹt bằng 180° nên góc ${z}${V}${y} = 180° − ${a}° = ${180 - a}°.`, { unit: "độ" }); }
  if (k === 2) { const a = rnd(10, 80); return input(`Góc vuông ${x}${V}${y} có tia ${V}${z} nằm trong góc. Biết góc ${x}${V}${z} = ${a}°. Số đo góc ${z}${V}${y} là bao nhiêu độ?`, 90 - a, `Góc vuông bằng 90° nên góc ${z}${V}${y} = 90° − ${a}° = ${90 - a}°.`, { unit: "độ" }); }
  if (k === 3) { const s = 2 * rnd(10, 85); return input(`Tia ${V}${z} chia góc ${x}${V}${y} = ${s}° thành hai góc bằng nhau. Số đo mỗi góc nhỏ là bao nhiêu độ?`, s / 2, `${s}° : 2 = ${s / 2}°.`, { unit: "độ" }); }
  if (k === 4) {
    const h = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), deg = Math.min(h * 30, 360 - h * 30);
    const nm = deg < 90 ? "góc nhọn" : deg === 90 ? "góc vuông" : deg < 180 ? "góc tù" : "góc bẹt";
    return choice(`Lúc ${h} giờ đúng, hai kim đồng hồ tạo thành góc gì?`, nm, ["góc nhọn", "góc vuông", "góc tù", "góc bẹt"].filter((s) => s !== nm), `Lúc ${h} giờ đúng, hai kim đồng hồ tạo thành góc ${deg}°, đó là ${nm}.`, { visual: "🕒" });
  }
  if (k === 5) {
    const [a, b, c] = shuffle(["a", "b", "c", "d", "m", "n", "p", "q"]).slice(0, 3), t = rnd(0, 3);
    const rel = [["vuông góc với", "vuông góc với", "song song với"], ["song song với", "song song với", "song song với"], ["song song với", "vuông góc với", "vuông góc với"], ["vuông góc với", "song song với", "vuông góc với"]][t];
    const ask = t === 3 ? [b, c] : [a, c];
    const given = t === 3 ? `đường thẳng ${a} ${rel[0]} đường thẳng ${b}, đường thẳng ${a} ${rel[1]} đường thẳng ${c}` : `đường thẳng ${a} ${rel[0]} đường thẳng ${b}, đường thẳng ${b} ${rel[1]} đường thẳng ${c}`;
    return choice(`Trong cùng một mặt phẳng, cho ba đường thẳng phân biệt ${a}, ${b}, ${c} sao cho ${given}. Hai đường thẳng ${ask[0]} và ${ask[1]} như thế nào?`, rel[2], ["song song với", "vuông góc với", "cắt nhau nhưng không vuông góc"].filter((s) => s !== rel[2]),
      rel[2] === "song song với" ? "Hai đường thẳng cùng vuông góc với một đường thẳng thì song song với nhau; hai đường thẳng cùng song song với đường thứ ba cũng song song với nhau." : "Một đường thẳng vuông góc với một trong hai đường thẳng song song thì cũng vuông góc với đường thẳng còn lại.");
  }
  const [A, B, C, D] = letters(4), sq = Math.random() < 0.4, nm = `${A}${B}${C}${D}`;
  if (k === 6) {
    const t = rnd(0, 2);
    if (t === 0) return choice(`Trong hình ${sq ? "vuông" : "chữ nhật"} ${nm}, cạnh nào song song với cạnh ${A}${B}?`, `${C}${D}`, [`${B}${C}`, `${D}${A}`], `Hai cạnh đối diện của hình ${sq ? "vuông" : "chữ nhật"} thì song song với nhau.`);
    if (t === 1) return choice(`Trong hình ${sq ? "vuông" : "chữ nhật"} ${nm}, cạnh nào KHÔNG vuông góc với cạnh ${A}${B}?`, `${C}${D}`, [`${B}${C}`, `${D}${A}`], `${C}${D} song song với ${A}${B}; hai cạnh kia vuông góc với ${A}${B}.`);
    return choice(`Trong hình ${sq ? "vuông" : "chữ nhật"} ${nm}, cạnh nào song song với cạnh ${B}${C}?`, `${D}${A}`, [`${A}${B}`, `${C}${D}`], `Hai cạnh đối diện của hình ${sq ? "vuông" : "chữ nhật"} thì song song với nhau.`);
  }
  const o = pick([["cặp cạnh song song", 2], ["góc vuông", 4], ["cặp cạnh bằng nhau", 2]]);
  const shape = sq && o[0] !== "cặp cạnh bằng nhau" ? "hình vuông" : "hình chữ nhật";
  return input(`${shape[0].toUpperCase() + shape.slice(1)} ${nm} có bao nhiêu ${o[0]}${o[0] === "cặp cạnh bằng nhau" ? " (cạnh đối diện)" : ""}?`, o[1], `${shape[0].toUpperCase() + shape.slice(1)} có ${o[1]} ${o[0]}.`);
} });

T.push({ id: "hinh-binh-hanh-hinh-thoi", name: "Hình bình hành và hình thoi", icon: "🔷", adv: false, desc: "Chu vi, diện tích hình bình hành, hình thoi", gen() {
  const k = rnd(0, 9), un = pick(["cm", "dm", "m"]), a = rnd(5, 30), h = rnd(3, 20), b = rnd(4, 25);
  const [A, B, C, D] = letters(4), nm = `${A}${B}${C}${D}`;
  if (k === 0) return input(`Một hình bình hành có độ dài đáy ${a} ${un} và chiều cao ${h} ${un}. Tính diện tích hình bình hành đó.`, a * h, `Diện tích = đáy × chiều cao = ${a} × ${h} = ${a * h} ${un}².`, { unit: `${un}²` });
  if (k === 1) return input(`Một mảnh đất hình bình hành có diện tích ${a * h} ${un}², đáy dài ${a} ${un}. Chiều cao tương ứng của mảnh đất là bao nhiêu?`, h, `Chiều cao = diện tích : đáy = ${a * h} : ${a} = ${h} ${un}.`, { unit: un });
  if (k === 2) return input(`Hình bình hành ${nm} có ${A}${B} = ${a} ${un}, ${B}${C} = ${b} ${un}. Tính chu vi hình bình hành đó.`, 2 * (a + b), `Chu vi = (${a} + ${b}) × 2 = ${2 * (a + b)} ${un}.`, { unit: un });
  if (k === 3) return input(`Một hình bình hành có chu vi ${2 * (a + b)} ${un}, một cạnh dài ${a} ${un}. Cạnh kề với nó dài bao nhiêu?`, b, `Nửa chu vi là ${a + b} ${un}. Cạnh còn lại: ${a + b} − ${a} = ${b} ${un}.`, { unit: un });
  if (k === 4) { const d1 = 2 * rnd(2, 15), d2 = rnd(4, 30); return input(`Một hình thoi có độ dài hai đường chéo là ${d1} ${un} và ${d2} ${un}. Tính diện tích hình thoi đó.`, d1 * d2 / 2, `Diện tích = (${d1} × ${d2}) : 2 = ${d1 * d2 / 2} ${un}².`, { unit: `${un}²` }); }
  if (k === 5) { const d1 = 2 * rnd(2, 15), d2 = rnd(4, 30); return input(`Hình thoi có diện tích ${d1 * d2 / 2} ${un}², một đường chéo dài ${d1} ${un}. Đường chéo còn lại dài bao nhiêu?`, d2, `Đường chéo còn lại = diện tích × 2 : ${d1} = ${d1 * d2} : ${d1} = ${d2} ${un}.`, { unit: un }); }
  if (k === 6) return input(`Hình thoi ${nm} có cạnh ${A}${B} = ${a} ${un}. Tính chu vi hình thoi đó.`, 4 * a, `Hình thoi có 4 cạnh bằng nhau: ${a} × 4 = ${4 * a} ${un}.`, { unit: un });
  if (k === 7) return input(`Một hình thoi có chu vi ${4 * a} ${un}. Mỗi cạnh của hình thoi dài bao nhiêu?`, a, `${4 * a} : 4 = ${a} ${un}.`, { unit: un });
  if (k === 8) {
    if (Math.random() < 0.5) return input(`Hình bình hành ${nm} có ${A}${B} = ${a} ${un} và ${B}${C} = ${b} ${un}. Cạnh ${C}${D} dài bao nhiêu?`, a, `Hai cạnh đối diện của hình bình hành bằng nhau nên ${C}${D} = ${A}${B} = ${a} ${un}.`, { unit: un });
    return input(`Hình thoi ${nm} có ${A}${B} = ${a} ${un}. Cạnh ${C}${D} dài bao nhiêu?`, a, `Bốn cạnh của hình thoi bằng nhau nên ${C}${D} = ${a} ${un}.`, { unit: un });
  }
  const o = pick([
    ["Hình nào có bốn cạnh bằng nhau và hai đường chéo vuông góc với nhau?", "Hình thoi", ["Hình bình hành", "Hình chữ nhật", "Hình tam giác"], "Hình thoi có bốn cạnh bằng nhau và hai đường chéo vuông góc với nhau."],
    ["Hình nào có hai cặp cạnh đối diện song song và bằng nhau nhưng không nhất thiết có góc vuông?", "Hình bình hành", ["Hình tam giác", "Hình tròn", "Hình năm cạnh"], "Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau."],
    ["Hai đường chéo của hình thoi như thế nào với nhau?", "Vuông góc với nhau", ["Song song với nhau", "Luôn bằng nhau", "Trùng nhau"], "Hai đường chéo của hình thoi vuông góc với nhau."],
    ["Diện tích hình thoi tính bằng cách nào?", "Tích hai đường chéo chia 2", ["Tích hai đường chéo", "Tổng hai đường chéo chia 2", "Cạnh nhân 4"], "Diện tích hình thoi bằng tích độ dài hai đường chéo rồi chia cho 2."],
  ]);
  return choice(o[0], o[1], o[2], o[3]);
} });

T.push({ id: "trung-binh-cong", name: "Số trung bình cộng", icon: "📊", adv: false, desc: "Tìm trung bình cộng của nhiều số", gen() {
  const k = rnd(0, 5), n = rnd(3, 5);
  if (k === 0) {
    const m = rnd(10, 90), arr = Array.from({ length: n }, () => rnd(Math.max(1, m - 9), m + 9));
    arr[n - 1] += (n - (arr.reduce((s, x) => s + x, 0) % n)) % n;
    const s = arr.reduce((p, x) => p + x, 0);
    return input(`Tìm số trung bình cộng của các số: ${arr.join(", ")}.`, s / n, `(${arr.join(" + ")}) : ${n} = ${s} : ${n} = ${s / n}.`);
  }
  if (k === 1) { const m = rnd(10, 300), a = rnd(5, 2 * m - 5); return input(`Trung bình cộng của hai số là ${m}. Biết một số là ${a}. Tìm số còn lại.`, 2 * m - a, `Tổng hai số: ${m} × 2 = ${2 * m}. Số còn lại: ${2 * m} − ${a} = ${2 * m - a}.`); }
  if (k === 2) {
    const [p, q, r, s] = shuffle(names), cnt = rnd(3, 4), nm = [p, q, r, s].slice(0, cnt), m = rnd(28, 45);
    const arr = nm.map(() => m + rnd(-4, 4));
    arr[cnt - 1] += (cnt - (arr.reduce((t, x) => t + x, 0) % cnt)) % cnt;
    const sum = arr.reduce((t, x) => t + x, 0);
    return input(`${joinAnd(nm)} cân nặng lần lượt là ${arr.join(", ")} ki-lô-gam. Trung bình mỗi bạn nặng bao nhiêu ki-lô-gam?`, sum / cnt, `(${arr.join(" + ")}) : ${cnt} = ${sum / cnt}.`, { unit: "kg" });
  }
  if (k === 3) { const c = rnd(4, 12), m = rnd(6, 40); return input(`Một tổ có ${c} bạn, trung bình mỗi bạn làm được ${m} bông hoa giấy. Hỏi cả tổ làm được bao nhiêu bông hoa?`, c * m, `Tổng số hoa = trung bình × số bạn = ${m} × ${c} = ${c * m}.`, { unit: "bông hoa" }); }
  if (k === 4) { const days = rnd(3, 7), m = rnd(20, 150); return input(`Trong ${days} ngày, trung bình mỗi ngày một cửa hàng bán được ${m} kg gạo. Hỏi trong ${days} ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?`, days * m, `${m} × ${days} = ${days * m}.`, { unit: "kg" }); }
  const arr = Array.from({ length: n }, () => rnd(5, 60)), s = arr.reduce((p, x) => p + x, 0), t = (n - (s % n)) % n;
  arr[0] += t;
  const tot = s + t;
  return numChoice(`Số trung bình cộng của ${arr.join(", ")} là:`, tot / n, `(${arr.join(" + ")}) : ${n} = ${tot / n}.`, null, { min: 1 });
} });

T.push({ id: "tim-hai-so-tong-hieu", name: "Tìm hai số khi biết tổng và hiệu", icon: "⚖️", adv: false, desc: "Bài toán tổng – hiệu", gen() {
  const k = rnd(0, 5), x = rnd(8, 150), H = rnd(2, x - 2), y = x - H, S = x + y;
  if (k === 0) return input(`Tổng của hai số là ${S}, hiệu của hai số là ${H}. Tìm số lớn.`, x, `Số lớn = (${S} + ${H}) : 2 = ${x}.`);
  if (k === 1) return input(`Tổng của hai số là ${S}, hiệu của hai số là ${H}. Tìm số bé.`, y, `Số bé = (${S} − ${H}) : 2 = ${y}.`);
  if (k === 2) { const [p, q] = shuffle(names); return input(`${p} và ${q} có tất cả ${S} viên bi. ${p} có nhiều hơn ${q} ${H} viên bi. Hỏi ${p} có bao nhiêu viên bi?`, x, `${p} có (${S} + ${H}) : 2 = ${x} viên bi.`, { unit: "viên bi" }); }
  if (k === 3) { const son = rnd(5, 12), dad = son + rnd(22, 32); return input(`Tổng số tuổi của hai bố con là ${son + dad} tuổi. Bố hơn con ${dad - son} tuổi. Hỏi con bao nhiêu tuổi?`, son, `Tuổi con = (${son + dad} − ${dad - son}) : 2 = ${son}.`, { unit: "tuổi" }); }
  if (k === 4) { const w = rnd(8, 40), l = w + rnd(2, 20); return input(`Một hình chữ nhật có nửa chu vi là ${l + w} m, chiều dài hơn chiều rộng ${l - w} m. Tính chiều dài hình chữ nhật.`, l, `Chiều dài = (${l + w} + ${l - w}) : 2 = ${l} m.`, { unit: "m" }); }
  const y2 = rnd(10, 300), c = rnd(2, 100);
  return input(`Hai kho thóc chứa tổng cộng ${2 * y2 + c} tấn thóc. Kho thứ nhất chứa nhiều hơn kho thứ hai ${c} tấn thóc. Hỏi kho thứ hai chứa bao nhiêu tấn thóc?`, y2, `Kho thứ hai chứa (${2 * y2 + c} − ${c}) : 2 = ${y2} tấn.`, { unit: "tấn" });
} });

T.push({ id: "phan-so", name: "Phân số", icon: "🍕", adv: false, desc: "Khái niệm, rút gọn, quy đồng, so sánh phân số", gen() {
  const k = rnd(0, 8);
  if (k === 0) {
    const d = rnd(4, 12), n = rnd(1, d - 1);
    return choice(`Hình được chia thành ${d} phần bằng nhau, trong đó ${n} phần được tô màu. Phân số chỉ phần đã tô màu là:`, f(n, d), [f(n, d - n), f(d - n, d), f(d, n), f(n, d + 1)],
      `Mẫu số là tổng số phần bằng nhau (${d}), tử số là số phần được tô (${n}).`, { visual: rep("🟩", n) + rep("⬜", d - n) });
  }
  if (k === 1) {
    const d = rnd(5, 12), n = rnd(1, d - 1), what = pick([["quả bóng", "bóng đỏ"], ["viên bi", "bi xanh"], ["bông hoa", "hoa hồng"]]);
    return choice(`Trong hộp có ${d} ${what[0]}, trong đó có ${n} ${what[1]}. Phân số chỉ số ${what[1]} trong tất cả ${what[0]} là:`, f(n, d), [f(d, n), f(n, d - n), f(d - n, d)], `${n} phần trong tổng số ${d} phần nên ta có ${f(n, d)}.`);
  }
  if (k === 2) {
    const [p, q] = coprime(9), m = rnd(2, 9), n = p * m, d = q * m;
    return input(`Rút gọn phân số ${f(n, d)} (viết kết quả là phân số tối giản).`, f(p, q), `Chia cả tử số và mẫu số cho ${m}: ${f(n, d)} = ${f(p, q)}.`);
  }
  if (k === 3) {
    const [p, q] = coprime(9), m = rnd(2, 9), n = p * m, d = q * m;
    return input(`Rút gọn phân số ${f(n, d)} đến phân số tối giản. Mẫu số của phân số tối giản đó là bao nhiêu?`, q, `${f(n, d)} = ${f(p, q)}, mẫu số là ${q}.`);
  }
  if (k === 4) {
    const [p, q] = coprime(15, 3), good = f(p, q), bad = new Set();
    while (bad.size < 3) { const [a, b] = coprime(9), m = rnd(2, 5); bad.add(f(a * m, b * m)); }
    return choice(`Phân số nào dưới đây là phân số tối giản?`, good, [...bad], `Phân số tối giản là phân số mà tử số và mẫu số không cùng chia hết cho số nào lớn hơn 1.`);
  }
  if (k === 5) {
    const a = rnd(1, 9), b = rnd(a + 1, 12), m = rnd(2, 6);
    return Math.random() < 0.5
      ? input(`Tìm số thích hợp: ${f(a, b)} = ${f("?", b * m).replace("?", "x")}. Số x là bao nhiêu?`, a * m, `Mẫu số nhân với ${m} nên tử số cũng nhân với ${m}: ${a} × ${m} = ${a * m}.`)
      : input(`Tìm số thích hợp: ${f(a * m, b * m)} = ${f(a, "x")}. Số x là bao nhiêu?`, b, `Chia cả tử số và mẫu số cho ${m}: mẫu số là ${b * m} : ${m} = ${b}.`);
  }
  if (k === 6) {
    for (;;) {
      const b = rnd(2, 12), d = rnd(2, 12);
      if (b === d) continue;
      const a = rnd(1, b - 1), c = rnd(1, d - 1), L = lcm(b, d), t = rnd(0, 2);
      if (t === 0) return input(`Mẫu số chung bé nhất khi quy đồng hai phân số ${f(a, b)} và ${f(c, d)} là bao nhiêu?`, L, `Mẫu số chung bé nhất là số nhỏ nhất mà cả ${b} và ${d} cùng chia hết (nhẩm theo bảng nhân): ${L}.`);
      if (t === 1) return input(`Quy đồng mẫu số hai phân số ${f(a, b)} và ${f(c, d)} với mẫu số chung bé nhất. Tử số của phân số thứ nhất sau khi quy đồng là bao nhiêu?`, a * (L / b), `Mẫu số chung là ${L}. ${f(a, b)} = ${f(a * (L / b), L)}.`);
      return input(`Quy đồng mẫu số hai phân số ${f(a, b)} và ${f(c, d)} với mẫu số chung bé nhất. Tử số của phân số thứ hai sau khi quy đồng là bao nhiêu?`, c * (L / d), `Mẫu số chung là ${L}. ${f(c, d)} = ${f(c * (L / d), L)}.`);
    }
  }
  if (k === 7) {
    const t = rnd(0, 3);
    let a, b, c, d;
    if (t === 0) { d = b = rnd(3, 15); a = rnd(1, b - 1); c = rnd(1, b - 1); }
    else if (t === 1) { a = c = rnd(1, 9); b = rnd(a + 1, 15); d = rnd(a + 1, 15); }
    else if (t === 2) { b = rnd(2, 9); d = rnd(2, 9); a = rnd(1, b + 3); c = rnd(1, d + 3); }
    else { b = rnd(2, 8); a = rnd(1, b - 1); const m = rnd(2, 3); c = a * m; d = b * m; }
    if (Math.random() < 0.3) { const [x, y] = [rnd(2, 9), rnd(1, 4)]; return cmpQ(`Điền dấu >, <, = thích hợp vào chỗ chấm:\n${f(x + y, x)} … 1`, x + y, x, `Phân số có tử số lớn hơn mẫu số thì lớn hơn 1.`); }
    return cmpQ(`Điền dấu >, <, = thích hợp vào chỗ chấm:\n${f(a, b)} … ${f(c, d)}`, a * d, c * b, `Quy đồng mẫu số rồi so sánh các tử số: ${f(a * d, b * d)} và ${f(c * b, b * d)}.`);
  }
  for (;;) {
    const fs = [0, 1, 2].map(() => { const d = rnd(2, 9); return [rnd(1, d + 2), d]; });
    const vals = new Set(fs.map(([n, d]) => n / d)), big = Math.random() < 0.5;
    if (vals.size < 3) continue;
    const key = (x) => x[0] / x[1], ans = fs.reduce((m, x) => ((big ? key(x) > key(m) : key(x) < key(m)) ? x : m));
    return choice(`Phân số nào ${big ? "lớn" : "bé"} nhất trong ba phân số sau?`, f(ans[0], ans[1]), fs.filter((x) => x !== ans).map((x) => f(x[0], x[1])), `Quy đồng mẫu số rồi so sánh tử số: ${f(ans[0], ans[1])} là phân số ${big ? "lớn" : "bé"} nhất.`);
  }
} });

T.push({ id: "phep-tinh-phan-so", name: "Cộng, trừ, nhân, chia phân số", icon: "🍰", adv: false, desc: "Bốn phép tính với phân số, phân số của một số", gen() {
  const k = rnd(0, 7), note = " (viết kết quả là phân số tối giản)";
  if (k === 0) { const d = rnd(3, 15), a = rnd(1, d - 1), c = rnd(1, d - 1); return input(`Tính: ${f(a, d)} + ${f(c, d)} = ?${note}`, fr(a + c, d), `Cộng hai tử số, giữ nguyên mẫu số: ${f(a + c, d)}${gcd(a + c, d) > 1 ? ", rút gọn được " + fr(a + c, d) : ""}.`); }
  if (k === 1) { const d = rnd(3, 15), c = rnd(1, d - 2), a = rnd(c + 1, d); return input(`Tính: ${f(a, d)} − ${f(c, d)} = ?${note}`, fr(a - c, d), `Trừ hai tử số, giữ nguyên mẫu số: ${f(a - c, d)}${gcd(a - c, d) > 1 ? ", rút gọn được " + fr(a - c, d) : ""}.`); }
  if (k === 2 || k === 3) {
    for (;;) {
      let b = rnd(2, 12), d = rnd(2, 12);
      if (b === d) continue;
      let a = rnd(1, b - 1), c = rnd(1, d - 1);
      const add = k === 2, L = lcm(b, d);
      if (!add) { if (a * d === c * b) continue; if (a * d < c * b) { [a, c] = [c, a]; [b, d] = [d, b]; } }
      const n = add ? a * (L / b) + c * (L / d) : a * (L / b) - c * (L / d);
      const unit = "lít";
      if (Math.random() < 0.4) {
        const txt = add ? `Một can có ${f(a, b)} ${unit} dầu, người ta đổ thêm ${f(c, d)} ${unit} dầu nữa. Hỏi can có tất cả bao nhiêu ${unit} dầu?` : `Một can có ${f(a, b)} ${unit} dầu, người ta đã dùng ${f(c, d)} ${unit} dầu. Hỏi trong can còn bao nhiêu ${unit} dầu?`;
        return input(`${txt}${note}`, fr(n, L), `Quy đồng mẫu số chung ${L}: ${f(a * (L / b), L)} ${add ? "+" : "−"} ${f(c * (L / d), L)} = ${f(n, L)}.`, { unit });
      }
      return input(`Tính: ${f(a, b)} ${add ? "+" : "−"} ${f(c, d)} = ?${note}`, fr(n, L),       `Quy đồng mẫu số chung ${L}: ${f(a * (L / b), L)} ${add ? "+" : "−"} ${f(c * (L / d), L)} = ${f(n, L)}${gcd(n, L) > 1 ? ", rút gọn được " + fr(n, L) : ""}.`);
    }
  }
  if (k === 4) {
    const a = rnd(1, 8), b = rnd(2, 9), c = rnd(1, 8), d = rnd(2, 9);
    if (Math.random() < 0.25) { const n = rnd(2, 9); return input(`Tính: ${f(a, b)} × ${n} = ?${note}`, fr(a * n, b), `Nhân tử số với ${n}, giữ nguyên mẫu số: ${f(a * n, b)}.`); }
    return input(`Tính: ${f(a, b)} × ${f(c, d)} = ?${note}`, fr(a * c, b * d), `Nhân tử số với tử số, mẫu số với mẫu số: ${f(a * c, b * d)}.`);
  }
  if (k === 5) {
    const a = rnd(1, 8), b = rnd(2, 9), c = rnd(1, 8), d = rnd(2, 9);
    if (Math.random() < 0.25) { const n = rnd(2, 9); return input(`Tính: ${f(a, b)} : ${n} = ?${note}`, fr(a, b * n), `Giữ nguyên tử số, nhân mẫu số với ${n}: ${f(a, b * n)}.`); }
    return input(`Tính: ${f(a, b)} : ${f(c, d)} = ?${note}`, fr(a * d, b * c), `Chia phân số: lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược: ${f(a, b)} × ${f(d, c)} = ${f(a * d, b * c)}.`);
  }
  if (k === 6) {
    const b = rnd(2, 9), a = rnd(1, b - 1), m = rnd(2, 30), N = b * m, ctx = rnd(0, 2);
    const txt = ctx === 0 ? `${f(a, b)} của ${N} là bao nhiêu?` : ctx === 1 ? `Lớp 4A có ${N} học sinh, trong đó ${f(a, b)} số học sinh thích bóng đá. Hỏi có bao nhiêu bạn thích bóng đá?` : `Một sợi dây dài ${N} m. Người ta cắt lấy ${f(a, b)} sợi dây. Đoạn dây cắt ra dài bao nhiêu mét?`;
    return input(txt, a * m, `${N} : ${b} × ${a} = ${m} × ${a} = ${a * m}.`);
  }
  const b = rnd(2, 9), a = rnd(1, b - 1), m = rnd(2, 20);
  return input(`${f(a, b)} của một số là ${a * m}. Số đó là bao nhiêu?`, b * m, `Số đó chia thành ${b} phần bằng nhau, ${a} phần là ${a * m} nên mỗi phần là ${a * m} : ${a} = ${m}. Số đó là ${m} × ${b} = ${b * m}.`);
} });

const SCALES = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 500000, 1000000];
function realLen(cm) {
  if (cm >= 100000 && cm % 100000 === 0) return [cm / 100000, "km"];
  if (cm % 100 === 0) return [cm / 100, "m"];
  return [cm, "cm"];
}

T.push({ id: "ti-so-ban-do", name: "Tỉ số và tỉ lệ bản đồ", icon: "🗺️", adv: false, desc: "Tỉ số, bài toán tổng – tỉ, hiệu – tỉ, tỉ lệ bản đồ", gen() {
  const k = rnd(0, 7);
  if (k === 0) {
    const [p, q] = coprime(9), m = rnd(2, 9);
    return input(`Tìm tỉ số của ${p * m} và ${q * m}. Viết dưới dạng phân số tối giản.`, f(p, q), `Tỉ số của ${p * m} và ${q * m} là ${f(p * m, q * m)} = ${f(p, q)}.`);
  }
  if (k === 1) {
    const [p, q] = coprime(9), m = rnd(2, 8), c = pick([["nam", "nữ", "bạn"], ["quả cam", "quả quýt", "quả"], ["bút đỏ", "bút xanh", "cái"]]);
    return input(`Trong hộp có ${p * m} ${c[0]} và ${q * m} ${c[1]}. Tìm tỉ số của số ${c[0]} và số ${c[1]} (viết dưới dạng phân số tối giản).`, f(p, q), `${f(p * m, q * m)} = ${f(p, q)}.`);
  }
  if (k === 2 || k === 3) {
    let p, q;
    do { [p, q] = coprime(8); } while (p >= q);
    const m = rnd(2, 25), S = (p + q) * m, ask = rnd(0, 1);
    return input(`Tổng của hai số là ${S}. Số thứ nhất bằng ${f(p, q)} số thứ hai. Tìm số thứ ${ask ? "hai" : "nhất"}.`, ask ? q * m : p * m,
      `Tổng số phần bằng nhau: ${p} + ${q} = ${p + q}. Giá trị một phần: ${S} : ${p + q} = ${m}. Số thứ ${ask ? "hai" : "nhất"}: ${m} × ${ask ? q : p} = ${ask ? q * m : p * m}.`);
  }
  if (k === 4) {
    let p, q;
    do { [p, q] = coprime(8); } while (p >= q);
    const m = rnd(2, 25), H = (q - p) * m, ask = rnd(0, 1);
    return input(`Hiệu của hai số là ${H}. Số bé bằng ${f(p, q)} số lớn. Tìm số ${ask ? "lớn" : "bé"}.`, ask ? q * m : p * m,
      `Hiệu số phần bằng nhau: ${q} − ${p} = ${q - p}. Giá trị một phần: ${H} : ${q - p} = ${m}. Số ${ask ? "lớn" : "bé"}: ${m} × ${ask ? q : p} = ${ask ? q * m : p * m}.`);
  }
  if (k === 5) {
    const L = rnd(2, 30), N = pick(SCALES), [v, u] = realLen(L * N);
    return input(`Trên bản đồ tỉ lệ 1 : ${fmt(N)}, quãng đường từ nhà Nam đến trường dài ${L} cm. Trên thực tế quãng đường đó dài bao nhiêu ${u}?`, v, `${L} × ${fmt(N)} = ${fmt(L * N)} cm = ${fmt(v)} ${u}.`, { unit: u });
  }
  if (k === 6) {
    const L = rnd(2, 30), N = pick(SCALES), [v, u] = realLen(L * N);
    if (u === "cm") return this.gen();
    return input(`Quãng đường thực tế dài ${fmt(v)} ${u}. Trên bản đồ tỉ lệ 1 : ${fmt(N)}, quãng đường đó dài bao nhiêu xăng-ti-mét?`, L, `${fmt(v)} ${u} = ${fmt(L * N)} cm. Độ dài trên bản đồ: ${fmt(L * N)} : ${fmt(N)} = ${L} cm.`, { unit: "cm" });
  }
  const N = pick(SCALES), [v, u] = realLen(N);
  if (u === "cm") return this.gen();
  return input(`Bản đồ có tỉ lệ 1 : ${fmt(N)}. Độ dài 1 cm trên bản đồ ứng với bao nhiêu ${u} trên thực tế?`, v, `Tỉ lệ 1 : ${fmt(N)} nghĩa là 1 cm trên bản đồ ứng với ${fmt(N)} cm = ${fmt(v)} ${u} thực tế.`, { unit: u });
} });

const COLORS = [["đỏ", "xanh"], ["vàng", "trắng"], ["đỏ", "vàng"], ["xanh", "tím"], ["trắng", "đen"]];
const STAT = [
  { head: "Số cây mỗi tổ trồng được", noun: "Tổ", labels: ["Tổ 1", "Tổ 2", "Tổ 3", "Tổ 4", "Tổ 5"], unit: "cây", lo: 10, hi: 60 },
  { head: "Số quyển sách thư viện cho mượn", noun: "Ngày", labels: ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu"], unit: "quyển", lo: 20, hi: 90 },
  { head: "Số ki-lô-gam giấy vụn mỗi lớp thu gom được", noun: "Lớp", labels: ["Lớp 4A", "Lớp 4B", "Lớp 4C", "Lớp 4D"], unit: "kg", lo: 15, hi: 80 },
  { head: "Số bạn tham gia mỗi câu lạc bộ", noun: "Câu lạc bộ", labels: ["CLB Vẽ", "CLB Cờ vua", "CLB Bóng đá", "CLB Múa", "CLB Đàn"], unit: "bạn", lo: 8, hi: 45 },
];

T.push({ id: "thong-ke-kha-nang", name: "Thống kê và khả năng xảy ra", icon: "📈", adv: false, desc: "Đọc bảng số liệu, biểu đồ cột, kiểm đếm, khả năng xảy ra", gen() {
  const k = rnd(0, 9);
  if (k <= 3) {
    const s = pick(STAT), n = s.labels.length, vals = distinct(n, s.lo, s.hi);
    const tbl = s.labels.map((l, i) => `${l}: ${vals[i]} ${s.unit}`).join("; ");
    const hd = `${s.head} như sau: ${tbl}.`;
    const mx = Math.max(...vals), mn = Math.min(...vals);
    if (k === 0) { const i = vals.indexOf(mx); return choice(`${hd}\n${s.noun} nào có số lượng nhiều nhất?`, s.labels[i], s.labels.filter((_, j) => j !== i).slice(0, 3), `Số lớn nhất là ${mx}, ứng với ${s.labels[i]}.`); }
    if (k === 1) { const i = vals.indexOf(mn); return choice(`${hd}\n${s.noun} nào có số lượng ít nhất?`, s.labels[i], s.labels.filter((_, j) => j !== i).slice(0, 3), `Số bé nhất là ${mn}, ứng với ${s.labels[i]}.`); }
    if (k === 2) { const tot = vals.reduce((a, b) => a + b, 0); return input(`${hd}\nTất cả có bao nhiêu ${s.unit}?`, tot, `${vals.join(" + ")} = ${tot}.`, { unit: s.unit }); }
    return input(`${hd}\nSố lớn nhất hơn số bé nhất bao nhiêu ${s.unit}?`, mx - mn, `${mx} − ${mn} = ${mx - mn}.`, { unit: s.unit });
  }
  if (k === 4) {
    const s = pick(STAT.slice(0, 3)), n = s.labels.length, u = pick([2, 5, 10, 20]), cells = distinct(n, 2, 9);
    const desc = s.labels.map((l, i) => `${l} cao ${cells[i]} ô`).join(", ");
    const hd = `Biểu đồ cột mô tả "${s.head.toLowerCase()}": mỗi ô trên biểu đồ ứng với ${u} ${s.unit}. Cột ${desc}.`;
    const t = rnd(0, 2), i = rnd(0, n - 1);
    if (t === 0) return input(`${hd}\n${s.labels[i]} có bao nhiêu ${s.unit}?`, cells[i] * u, `${cells[i]} × ${u} = ${cells[i] * u}.`, { unit: s.unit });
    if (t === 1) return input(`${hd}\nTất cả có bao nhiêu ${s.unit}?`, cells.reduce((a, b) => a + b, 0) * u, `Tổng số ô: ${cells.join(" + ")} = ${cells.reduce((a, b) => a + b, 0)}; nhân với ${u}.`, { unit: s.unit });
    return input(`${hd}\nCột cao nhất hơn cột thấp nhất bao nhiêu ${s.unit}?`, (Math.max(...cells) - Math.min(...cells)) * u, `(${Math.max(...cells)} − ${Math.min(...cells)}) × ${u}.`, { unit: s.unit });
  }
  if (k === 5) {
    const t = rnd(0, 1), cnt = rnd(12, 18), arr = Array.from({ length: cnt }, () => t ? pick(["S", "N"]) : rnd(1, 6));
    const target = t ? "S" : rnd(1, 6), c = arr.filter((x) => x === target).length;
    const ctx = t ? `Nam tung một đồng xu ${cnt} lần, kết quả ghi lại (S: mặt sấp, N: mặt ngửa): ${arr.join(" ")}.\nMặt S xuất hiện bao nhiêu lần?` : `Gieo một con xúc xắc ${cnt} lần, số chấm ghi lại là: ${arr.join(", ")}.\nMặt ${target} chấm xuất hiện bao nhiêu lần?`;
    return input(ctx, c, `Đếm cẩn thận từng lần ta được ${c} lần.`, { unit: "lần" });
  }
  if (k === 6) {
    const [c1, c2] = pick(COLORS), a = rnd(2, 12), b = Math.random() < 0.15 ? a : rnd(2, 12);
    const ans = a > b ? `Bi ${c1}` : a < b ? `Bi ${c2}` : "Khả năng như nhau";
    return choice(`Trong hộp có ${a} viên bi ${c1} và ${b} viên bi ${c2} (cùng kích thước). Không nhìn vào hộp, lấy ra một viên bi. Khả năng lấy được viên bi màu nào cao hơn?`, ans, [`Bi ${c1}`, `Bi ${c2}`, "Khả năng như nhau"], `Màu nào có nhiều viên hơn thì dễ lấy được hơn.`);
  }
  if (k === 7) {
    const [c1, c2] = pick(COLORS), n1 = rnd(3, 9), t = rnd(0, 2);
    if (t === 0) return choice(`Trong hộp chỉ có ${n1} viên bi ${c1}. Không nhìn, lấy ra một viên bi. Lấy được viên bi ${c1} là:`, "Chắc chắn", ["Không thể", "Có thể"], `Trong hộp chỉ có bi ${c1} nên chắc chắn lấy được bi ${c1}.`);
    if (t === 1) return choice(`Trong hộp chỉ có ${n1} viên bi ${c1}. Không nhìn, lấy ra một viên bi. Lấy được viên bi ${c2} là:`, "Không thể", ["Chắc chắn", "Có thể"], `Trong hộp không có bi ${c2} nên không thể lấy được.`);
    return choice(`Trong hộp có ${n1} viên bi ${c1} và ${rnd(2, 8)} viên bi ${c2}. Không nhìn, lấy ra một viên bi. Lấy được viên bi ${c2} là:`, "Có thể", ["Chắc chắn", "Không thể"], `Trong hộp có cả hai màu nên có thể lấy được bi ${c2}, nhưng không chắc chắn.`);
  }
  if (k === 8) {
    const o = pick([["số chấm nhỏ hơn 7", "Chắc chắn"], ["số chấm lớn hơn 6", "Không thể"], ["số chấm là số chẵn", "Có thể"], ["số chấm bằng 3", "Có thể"], ["số chấm chia hết cho 7", "Không thể"], ["số chấm lớn hơn 0", "Chắc chắn"], ["số chấm là số lẻ", "Có thể"]]);
    return choice(`Gieo một con xúc xắc có 6 mặt (từ 1 đến 6 chấm). Mặt trên có ${o[0]} là:`, o[1], ["Chắc chắn", "Có thể", "Không thể"].filter((s) => s !== o[1]), `Xét các số chấm từ 1 đến 6 để kết luận.`);
  }
  const t = rnd(0, 2);
  if (t === 0) { const n = rnd(20, 60), a = rnd(5, n - 5); return input(`Tung một đồng xu ${n} lần, có ${a} lần xuất hiện mặt sấp. Hỏi mặt ngửa xuất hiện bao nhiêu lần?`, n - a, `${n} − ${a} = ${n - a}.`, { unit: "lần" }); }
  if (t === 1) { const m = rnd(2, 4), cs = shuffle(["đỏ", "xanh", "vàng", "tím"]).slice(0, m); return input(`Trong hộp có bi màu ${joinAnd(cs)}. Lấy ngẫu nhiên một viên bi thì có thể xảy ra bao nhiêu kết quả về màu?`, m, `Mỗi màu là một kết quả có thể xảy ra, có ${m} màu.`); }
  const p = rnd(4, 12);
  return input(`Một vòng quay may mắn chia thành ${p} phần bằng nhau, đánh số từ 1 đến ${p}. Khi quay, mũi tên có thể chỉ vào bao nhiêu kết quả khác nhau?`, p, `Mỗi phần là một kết quả, nên có ${p} kết quả.`);
} });

/* ================= NÂNG CAO ================= */

T.push({ id: "tong-hieu-ti-nang-cao", name: "Tổng – hiệu – tỉ nhiều bước", icon: "🧩", adv: true, desc: "Bài toán tổng, hiệu, tỉ cần nhiều bước giải", gen() {
  const k = rnd(0, 8);
  let p, q;
  do { [p, q] = coprime(8); } while (p >= q);
  if (k === 0) { const m = rnd(3, 25), S = (p + q) * m; return input(`Tổng của hai số là ${S}. Số bé bằng ${f(p, q)} số lớn. Hiệu của hai số đó là bao nhiêu?`, (q - p) * m, `Một phần: ${S} : ${p + q} = ${m}. Hiệu: ${q - p} phần = ${(q - p) * m}.`); }
  if (k === 1) { const m = rnd(3, 25), H = (q - p) * m; return input(`Hiệu của hai số là ${H}. Số bé bằng ${f(p, q)} số lớn. Tổng của hai số đó là bao nhiêu?`, (p + q) * m, `Một phần: ${H} : ${q - p} = ${m}. Tổng: ${p + q} phần = ${(p + q) * m}.`); }
  if (k === 2) {
    const r = rnd(3, 7), c0 = rnd(6, 12), n = rnd(2, 5), t = rnd(0, 1);
    return t === 0
      ? input(`Hiện nay tuổi mẹ gấp ${r} lần tuổi con và mẹ hơn con ${(r - 1) * c0} tuổi. Hỏi ${n} năm nữa mẹ bao nhiêu tuổi?`, r * c0 + n, `Tuổi con hiện nay: ${(r - 1) * c0} : ${r - 1} = ${c0}. Tuổi mẹ hiện nay: ${r * c0}. Sau ${n} năm: ${r * c0 + n}.`, { unit: "tuổi" })
      : input(`Hiện nay tuổi mẹ gấp ${r} lần tuổi con và mẹ hơn con ${(r - 1) * c0} tuổi. Hỏi ${n} năm trước, tổng số tuổi của hai mẹ con là bao nhiêu?`, (r + 1) * c0 - 2 * n, `Tuổi con: ${c0}, tuổi mẹ: ${r * c0}. ${n} năm trước tổng tuổi: ${(r + 1) * c0} − ${2 * n} = ${(r + 1) * c0 - 2 * n}.`, { unit: "tuổi" });
  }
  if (k === 3) {
    const z = rnd(5, 60), a = rnd(2, 15), b = rnd(2, 15), y = z + b, x = y + a, S = x + y + z, ask = rnd(0, 2);
    return input(`Ba số có tổng là ${S}. Số thứ nhất hơn số thứ hai ${a}, số thứ hai hơn số thứ ba ${b}. Tìm số thứ ${["nhất", "hai", "ba"][ask]}.`, [x, y, z][ask],
      `Nếu bớt phần hơn kém: 3 lần số thứ ba = ${S} − ${a + b} − ${b} = ${3 * z}. Số thứ ba là ${z}, số thứ hai ${y}, số thứ nhất ${x}.`);
  }
  if (k === 4) {
    const t = rnd(5, 60), B = rnd(20, 300), A = B + 2 * t;
    return Math.random() < 0.5
      ? input(`Kho A có ${A} tấn gạo, kho B có ${B} tấn gạo. Phải chuyển bao nhiêu tấn gạo từ kho A sang kho B để số gạo hai kho bằng nhau?`, t, `Hai kho hơn kém nhau ${A} − ${B} = ${A - B} tấn; chuyển một nửa: ${A - B} : 2 = ${t} tấn.`, { unit: "tấn" })
      : input(`Hai thùng có tổng ${A + B} lít nước. Nếu chuyển ${t} lít từ thùng thứ nhất sang thùng thứ hai thì hai thùng bằng nhau. Hỏi thùng thứ nhất ban đầu có bao nhiêu lít?`, A, `Lúc sau mỗi thùng có ${A + B} : 2 = ${(A + B) / 2} lít. Thùng thứ nhất ban đầu: ${(A + B) / 2} + ${t} = ${A}.`, { unit: "lít" });
  }
  if (k === 5) {
    let m, t;
    do { m = rnd(2, 12); t = (q - p) * m; } while (t % 2 !== 0);
    const [u, v] = shuffle(names), tt = t / 2;
    const ask = rnd(0, 1);
    return input(`${u} có số nhãn vở bằng ${f(p, q)} số nhãn vở của ${v}. Nếu ${v} cho ${u} ${tt} nhãn vở thì hai bạn có số nhãn vở bằng nhau. Hỏi ${ask ? `${v} có` : "cả hai bạn có"} bao nhiêu nhãn vở?`, ask ? q * m : (p + q) * m,
      `Hai bạn hơn kém nhau ${tt * 2} nhãn, ứng với ${q - p} phần nên một phần là ${m}. ${v} có ${q * m}, ${u} có ${p * m}.`, { unit: "nhãn vở" });
  }
  if (k === 6) {
    const m = rnd(2, 12), w = p * m, l = q * m, ask = rnd(0, 1);
    return input(`Một hình chữ nhật có chiều rộng bằng ${f(p, q)} chiều dài và chiều dài hơn chiều rộng ${l - w} m. Tính ${ask ? "diện tích" : "chu vi"} hình chữ nhật đó.`, ask ? l * w : 2 * (l + w),
      `Một phần: ${l - w} : ${q - p} = ${m}. Chiều dài ${l} m, chiều rộng ${w} m. ${ask ? `Diện tích: ${l} × ${w} = ${l * w} m².` : `Chu vi: (${l} + ${w}) × 2 = ${2 * (l + w)} m.`}`, { unit: ask ? "m²" : "m" });
  }
  if (k === 7) {
    const m = rnd(3, 20), a = q * m, b = p * m, give = rnd(1, Math.floor((a - b) / 2));
    return input(`Số gạo ở thùng thứ nhất là ${fmt(a)} kg, thùng thứ hai bằng ${f(p, q)} số gạo thùng thứ nhất. Người ta lấy ${give} kg ở thùng thứ nhất rồi đổ vào thùng thứ hai. Hỏi sau đó thùng thứ hai có bao nhiêu ki-lô-gam gạo?`, b + give, `Thùng thứ hai ban đầu: ${fmt(a)} : ${q} × ${p} = ${b} kg. Sau khi đổ thêm ${give} kg: ${b + give} kg.`, { unit: "kg" });
  }
  const m = rnd(3, 25), S = (p + q) * m, c = rnd(1, 9);
  return input(`Hai lớp 4A và 4B trồng được tất cả ${S} cây. Số cây của lớp 4A bằng ${f(p, q)} số cây của lớp 4B. Lớp 4B trồng nhiều hơn lớp 4A bao nhiêu cây?`, (q - p) * m, `Một phần: ${S} : ${p + q} = ${m} cây. Lớp 4B hơn lớp 4A ${q - p} phần: ${(q - p) * m} cây.`, { unit: "cây" });
} });

T.push({ id: "tinh-nhanh", name: "Tính nhanh", icon: "⚡", adv: true, desc: "Dùng tính chất kết hợp, phân phối để tính nhanh", gen() {
  const k = rnd(0, 7);
  if (k === 0) {
    const M = pick([100, 1000]), x = rnd(M / 10 + 1, M - 1), y = rnd(M / 10 + 1, M - 1);
    const e = shuffle([x, M - x, y, M - y]);
    return input(`Tính nhanh: ${e.join(" + ")}`, 2 * M, `Ghép các số có tổng tròn ${fmt(M)}: ${x} + ${M - x} = ${fmt(M)} và ${y} + ${M - y} = ${fmt(M)}. Kết quả ${fmt(2 * M)}.`);
  }
  if (k === 1) {
    const M = pick([10, 100, 1000]), a = rnd(12, 99), b = rnd(2, M - 2), c = M - b;
    return Math.random() < 0.5
      ? input(`Tính nhanh: ${a} × ${b} + ${a} × ${c}`, a * M, `${a} × (${b} + ${c}) = ${a} × ${fmt(M)} = ${fmt(a * M)}.`)
      : input(`Tính nhanh: ${b} × ${a} + ${c} × ${a}`, a * M, `(${b} + ${c}) × ${a} = ${fmt(M)} × ${a} = ${fmt(a * M)}.`);
  }
  if (k === 2) {
    const M = pick([10, 100]), a = rnd(12, 99), c = rnd(2, 40), b = c + M;
    return input(`Tính nhanh: ${a} × ${b} − ${a} × ${c}`, a * M, `${a} × (${b} − ${c}) = ${a} × ${M} = ${a * M}.`);
  }
  if (k === 3) {
    const pr = pick([[25, 4], [125, 8], [5, 2], [50, 2], [250, 4], [20, 5]]), z = rnd(3, 99), e = shuffle([pr[0], pr[1], z]);
    const P = pr[0] * pr[1];
    return input(`Tính nhanh: ${e.join(" × ")}`, P * z, `Nhân ${pr[0]} × ${pr[1]} = ${P} trước, rồi nhân với ${z}: ${fmt(P * z)}.`);
  }
  if (k === 4) {
    const a = rnd(12, 99), t = rnd(0, 3);
    if (t === 0) { const m = pick([9, 99, 999]); return input(`Tính nhanh: ${a} × ${m} + ${a}`, a * (m + 1), `${a} × ${m} + ${a} × 1 = ${a} × ${m + 1} = ${fmt(a * (m + 1))}.`); }
    if (t === 1) { const m = pick([11, 101, 1001]); return input(`Tính nhanh: ${a} × ${m} − ${a}`, a * (m - 1), `${a} × ${m} − ${a} × 1 = ${a} × ${m - 1} = ${fmt(a * (m - 1))}.`); }
    if (t === 2) { const m = pick([9, 99]); return input(`Tính nhanh: ${m} × ${a} + ${a}`, a * (m + 1), `${m} × ${a} + ${a} = (${m} + 1) × ${a} = ${fmt(a * (m + 1))}.`); }
    const b = rnd(2, 9); return input(`Tính nhanh: ${a} × ${b} + ${a} × ${10 - b}`, a * 10, `${a} × (${b} + ${10 - b}) = ${a} × 10 = ${a * 10}.`);
  }
  if (k === 5) {
    const t = rnd(0, 2);
    if (t === 0) { const d = pick([1, 1, 2, 3, 5, 10]), n = rnd(10, 60); return input(`Tính tổng: ${d} + ${2 * d} + ${3 * d} + … + ${n * d} (các số hạng hơn kém nhau ${d}, bắt đầu từ ${d})`, d * n * (n + 1) / 2, `Có ${n} số hạng. Tổng = (${d} + ${n * d}) × ${n} : 2 = ${fmt(d * n * (n + 1) / 2)}.`); }
    if (t === 1) { const n = rnd(5, 50); return input(`Tính tổng: 1 + 3 + 5 + … + ${2 * n - 1} (các số lẻ liên tiếp)`, n * n, `Có ${n} số hạng. Tổng = (1 + ${2 * n - 1}) × ${n} : 2 = ${n * n}.`); }
    const n = rnd(5, 50); return input(`Tính tổng: 2 + 4 + 6 + … + ${2 * n} (các số chẵn liên tiếp)`, n * (n + 1), `Có ${n} số hạng. Tổng = (2 + ${2 * n}) × ${n} : 2 = ${n * (n + 1)}.`);
  }
  if (k === 6) {
    const A = rnd(500, 9000), B = rnd(11, 400), C = rnd(11, 400);
    return Math.random() < 0.5
      ? input(`Tính nhanh: (${A} + ${B}) − (${A} − ${C})`, B + C, `Bỏ ngoặc, ${A} bị triệt tiêu: ${B} + ${C} = ${B + C}.`)
      : input(`Tính nhanh: (${A} + ${B}) − (${A} + ${C}) + ${C}`, B, `${A} + ${B} − ${A} − ${C} + ${C} = ${B}.`);
  }
  const a = rnd(11, 99), b = rnd(2, 9), c = rnd(2, 9);
  return input(`Tính nhanh: ${a} × ${b} × ${c} : ${b} : ${c}`.replace(/ : /g, " : "), a, `Nhân rồi chia cho cùng một số thì giá trị không đổi nên kết quả là ${a}.`);
} });

T.push({ id: "tim-x-nang-cao", name: "Tìm x nhiều dạng", icon: "❓", adv: true, desc: "Tìm x trong biểu thức nhiều bước, có cả phân số", gen() {
  const k = rnd(0, 11), pre = "Tìm x, biết: ";
  const note = " (viết x là số hoặc phân số tối giản)";
  if (k === 0) { const a = rnd(10, 90), b = rnd(3, 12), c = rnd(Math.floor(a / b) + 1, 30); return input(`${pre}x + ${a} = ${b} × ${c}`, b * c - a, `x = ${b} × ${c} − ${a} = ${b * c} − ${a} = ${b * c - a}.`); }
  if (k === 1) { const a = rnd(5, 60), x = a + rnd(2, 40), b = rnd(2, 9); return input(`${pre}(x − ${a}) × ${b} = ${(x - a) * b}`, x, `x − ${a} = ${(x - a) * b} : ${b} = ${x - a}, nên x = ${x - a} + ${a} = ${x}.`); }
  if (k === 2) { const x = rnd(2, 20), b = rnd(2, 12); return input(`${pre}${x * b} : x = ${b}`, x, `x = ${x * b} : ${b} = ${x}.`); }
  if (k === 3) { const a = rnd(2, 12), b = rnd(2, 40), c = rnd(2, 9); return input(`${pre}x : ${a} + ${c} = ${b + c}`, a * b, `x : ${a} = ${b + c} − ${c} = ${b}, nên x = ${b} × ${a} = ${a * b}.`); }
  if (k === 4) { const x = rnd(5, 90), a = rnd(2, 9), c = rnd(2, 99); return input(`${pre}x × ${a} + ${c} = ${x * a + c}`, x, `x × ${a} = ${x * a + c} − ${c} = ${x * a}, nên x = ${x * a} : ${a} = ${x}.`); }
  if (k === 5) { const x = rnd(3, 50), a = rnd(2, 9), b = rnd(2, 9); return input(`${pre}x × ${a} + x × ${b} = ${x * (a + b)}`, x, `x × (${a} + ${b}) = ${x * (a + b)}, nên x = ${x * (a + b)} : ${a + b} = ${x}.`); }
  if (k === 6) { const b = rnd(2, 9), q = rnd(2, 40), c = rnd(2, 30), a = c + q; return input(`${pre}${a} − x : ${b} = ${c}`, q * b, `x : ${b} = ${a} − ${c} = ${q}, nên x = ${q} × ${b} = ${q * b}.`); }
  if (k === 7) { const x = rnd(3, 50), a = rnd(3, 9); return input(`${pre}x × ${a} − x = ${x * (a - 1)}`, x, `x × (${a} − 1) = ${x * (a - 1)}, nên x = ${x * (a - 1)} : ${a - 1} = ${x}.`); }
  for (;;) {
    let a = rnd(1, 8), b = rnd(2, 9), c = rnd(1, 8), d = rnd(2, 9);
    const t = rnd(0, 5);
    if (t === 0) { if (c * b <= a * d) continue; return input(`${pre}x + ${f(a, b)} = ${f(c, d)}${note}`, fr(c * b - a * d, b * d), `x = ${f(c, d)} − ${f(a, b)} = ${fr(c * b - a * d, b * d)}.`); }
    if (t === 1) return input(`${pre}x − ${f(a, b)} = ${f(c, d)}${note}`, fr(a * d + c * b, b * d), `x = ${f(a, b)} + ${f(c, d)} = ${fr(a * d + c * b, b * d)}.`);
    if (t === 2) return input(`${pre}x × ${f(a, b)} = ${f(c, d)}${note}`, fr(c * b, d * a), `x = ${f(c, d)} : ${f(a, b)} = ${fr(c * b, d * a)}.`);
    if (t === 3) return input(`${pre}x : ${f(a, b)} = ${f(c, d)}${note}`, fr(a * c, b * d), `x = ${f(c, d)} × ${f(a, b)} = ${fr(a * c, b * d)}.`);
    if (t === 4) return input(`${pre}${f(a, b)} : x = ${f(c, d)}${note}`, fr(a * d, b * c), `x = ${f(a, b)} : ${f(c, d)} = ${fr(a * d, b * c)}.`);
    if (a * d <= c * b) continue;
    return input(`${pre}${f(a, b)} − x = ${f(c, d)}${note}`, fr(a * d - c * b, b * d), `x = ${f(a, b)} − ${f(c, d)} = ${fr(a * d - c * b, b * d)}.`);
  }
} });

T.push({ id: "quy-luat-day-so", name: "Quy luật dãy số", icon: "🔁", adv: true, desc: "Tìm quy luật: cộng, nhân, Fibonacci, số hạng thứ n", gen() {
  const k = rnd(0, 8), sq = (arr) => arr.map(fmt).join(", ");
  if (k === 0 || k === 1) {
    const a = rnd(1, 40), d = rnd(2, 12), seq = [0, 1, 2, 3, 4].map((i) => a + i * d);
    return input(`Tìm số hạng tiếp theo của dãy số: ${sq(seq)}, …`, a + 5 * d, `Mỗi số hơn số liền trước ${d} đơn vị, nên số tiếp theo là ${a + 4 * d} + ${d} = ${a + 5 * d}.`);
  }
  if (k === 2) {
    const a = rnd(1, 6), q = rnd(2, 5), seq = [0, 1, 2, 3].map((i) => a * q ** i);
    return input(`Tìm số hạng tiếp theo của dãy số: ${sq(seq)}, …`, a * q ** 4, `Mỗi số bằng số liền trước nhân với ${q}: ${seq[3]} × ${q} = ${a * q ** 4}.`);
  }
  if (k === 3) {
    const s = [rnd(1, 6), rnd(1, 6)];
    for (let i = 2; i < 7; i++) s.push(s[i - 1] + s[i - 2]);
    return input(`Tìm số hạng tiếp theo của dãy số: ${sq(s.slice(0, 6))}, …`, s[6], `Từ số hạng thứ ba, mỗi số bằng tổng hai số liền trước: ${s[4]} + ${s[5]} = ${s[6]}.`);
  }
  if (k === 4) {
    const e = rnd(1, 4), g = rnd(1, 3), s0 = rnd(0, 10), t = [s0];
    for (let i = 0; i < 5; i++) t.push(t[i] + e + i * g);
    return input(`Tìm số hạng tiếp theo của dãy số: ${sq(t.slice(0, 5))}, …`, t[5], `Hiệu giữa hai số liền nhau lần lượt là ${e}, ${e + g}, ${e + 2 * g}, … nên số tiếp theo hơn ${t[4]} là ${e + 4 * g}: ${t[5]}.`);
  }
  if (k === 5) {
    const a = rnd(1, 30), d = rnd(2, 12), n = rnd(10, 40);
    return input(`Cho dãy số: ${sq([0, 1, 2, 3].map((i) => a + i * d))}, … Số hạng thứ ${n} của dãy là số nào?`, a + (n - 1) * d, `Số hạng thứ ${n} = ${a} + ${n - 1} × ${d} = ${a + (n - 1) * d}.`);
  }
  if (k === 6) {
    const a = rnd(1, 30), d = rnd(2, 9), n = rnd(10, 60), last = a + (n - 1) * d;
    return input(`Dãy số ${a}, ${a + d}, ${a + 2 * d}, …, ${last} (hai số liền nhau hơn kém nhau ${d} đơn vị) có bao nhiêu số hạng?`, n, `Số số hạng = (${last} − ${a}) : ${d} + 1 = ${n}.`);
  }
  if (k === 7) {
    const o = pick([["2, 4, 6, 8, …", (n) => 2 * n], ["1, 3, 5, 7, …", (n) => 2 * n - 1], ["1, 4, 9, 16, …", (n) => n * n], ["5, 10, 15, 20, …", (n) => 5 * n], ["3, 6, 9, 12, …", (n) => 3 * n], ["10, 20, 30, 40, …", (n) => 10 * n]]), n = rnd(10, 60);
    return input(`Cho dãy số: ${o[0]} Số hạng thứ ${n} của dãy là số nào?`, o[1](n), `Tìm quy luật của dãy rồi áp dụng cho số hạng thứ ${n}: ${fmt(o[1](n))}.`);
  }
  const a = rnd(1, 20), b = rnd(1, 20), d = rnd(2, 9), e = rnd(2, 9), seq = [a, b, a + d, b + e, a + 2 * d, b + 2 * e];
  return input(`Tìm số hạng tiếp theo của dãy số: ${sq(seq)}, …\n(Gợi ý: các số ở vị trí lẻ theo một quy luật, các số ở vị trí chẵn theo một quy luật khác.)`, a + 3 * d, `Các số ở vị trí lẻ ${a}, ${a + d}, ${a + 2 * d}, … tăng ${d} đơn vị mỗi lần nên số tiếp theo là ${a + 3 * d}.`);
} });

T.push({ id: "trung-binh-cong-nang-cao", name: "Trung bình cộng nâng cao", icon: "📉", adv: true, desc: "Thêm, bớt số hạng; trung bình cộng của nhiều nhóm", gen() {
  const k = rnd(0, 6);
  if (k === 0) {
    const n = rnd(3, 5), m = rnd(10, 60); let b = rnd(5, 80);
    b += ((n + 1) - ((n * m + b) % (n + 1))) % (n + 1);
    return input(`Trung bình cộng của ${n} số là ${m}. Nếu thêm số ${b} vào thì trung bình cộng của ${n + 1} số là bao nhiêu?`, (n * m + b) / (n + 1), `Tổng ${n} số: ${m} × ${n} = ${n * m}. Tổng mới: ${n * m} + ${b} = ${n * m + b}. Trung bình: ${n * m + b} : ${n + 1} = ${(n * m + b) / (n + 1)}.`);
  }
  if (k === 1) {
    for (;;) {
      const n = rnd(3, 5), m = rnd(10, 60), r = rnd(10, 60), b = (n + 1) * m - n * r;
      if (b < 2 || b > 120 || r === m) continue;
      return input(`Trung bình cộng của ${n + 1} số là ${m}. Nếu bỏ đi số ${b} thì trung bình cộng của ${n} số còn lại là bao nhiêu?`, r, `Tổng ${n + 1} số: ${m} × ${n + 1} = ${(n + 1) * m}. Còn lại: ${(n + 1) * m} − ${b} = ${n * r}. Trung bình: ${n * r} : ${n} = ${r}.`);
    }
  }
  if (k === 2) {
    for (;;) {
      const m = rnd(10, 80), kk = rnd(10, 80), z = 3 * kk - 2 * m;
      if (z < 2 || z === m) continue;
      return input(`Trung bình cộng của hai số là ${m}. Khi thêm một số nữa thì trung bình cộng của ba số là ${kk}. Tìm số thêm vào.`, z, `Tổng ba số: ${kk} × 3 = ${3 * kk}. Tổng hai số: ${m} × 2 = ${2 * m}. Số thêm vào: ${3 * kk} − ${2 * m} = ${z}.`);
    }
  }
  if (k === 3) {
    const n = rnd(3, 6), m = rnd(20, 90), m2 = m + rnd(1, 10), x = (n + 1) * m2 - n * m;
    return input(`${n} ngày đầu tuần, trung bình mỗi ngày cửa hàng bán được ${m} chiếc bánh. Để trung bình mỗi ngày trong ${n + 1} ngày đạt ${m2} chiếc bánh thì ngày cuối phải bán bao nhiêu chiếc bánh?`, x, `Tổng ${n + 1} ngày: ${m2} × ${n + 1} = ${(n + 1) * m2}. Tổng ${n} ngày đầu: ${m} × ${n} = ${n * m}. Ngày cuối: ${(n + 1) * m2} − ${n * m} = ${x}.`, { unit: "chiếc" });
  }
  if (k === 4) {
    for (;;) {
      const x1 = rnd(20, 100), a = rnd(2, 20), b = rnd(2, 20);
      if ((b - a) % 3 !== 0 || x1 <= a) continue;
      const m = (3 * x1 - a + b) / 3;
      return input(`Trung bình cộng của ba số là ${m}. Số thứ hai kém số thứ nhất ${a}, số thứ ba hơn số thứ nhất ${b}. Tìm số thứ ba.`, x1 + b, `Tổng ba số: ${3 * m}. Nếu cả ba bằng số thứ nhất thì tổng là ${3 * m} + ${a} − ${b} = ${3 * x1}, nên số thứ nhất là ${x1} và số thứ ba là ${x1 + b}.`);
    }
  }
  if (k === 5) {
    for (let t = 0; t < 2000; t++) {
      const n1 = rnd(2, 8), n2 = rnd(2, 8), m1 = rnd(20, 70), m2 = rnd(20, 70);
      if ((n1 * m1 + n2 * m2) % (n1 + n2) !== 0 || m1 === m2) continue;
      const g = pick(["Nhóm A", "Tổ 1"]), h = g === "Nhóm A" ? "nhóm B" : "tổ 2";
      return input(`${g} có ${n1} bạn, cân nặng trung bình ${m1} kg mỗi bạn. ${h[0].toUpperCase() + h.slice(1)} có ${n2} bạn, cân nặng trung bình ${m2} kg mỗi bạn. Cả hai nhóm có cân nặng trung bình mỗi bạn là bao nhiêu ki-lô-gam?`, (n1 * m1 + n2 * m2) / (n1 + n2), `Tổng cân nặng: ${n1} × ${m1} + ${n2} × ${m2} = ${n1 * m1 + n2 * m2}. Chia cho ${n1 + n2} bạn: ${(n1 * m1 + n2 * m2) / (n1 + n2)}.`, { unit: "kg" });
    }
  }
  for (;;) {
    const n = rnd(5, 15), m = rnd(9, 10), d = rnd(1, 2), age = m + (n + 1) * d;
    if (age < 20 || age > 60) continue;
    return input(`Một nhóm có ${n} bạn nhỏ, trung bình mỗi bạn ${m} tuổi. Khi có thêm một cô giáo cùng tham gia thì tuổi trung bình của cả nhóm là ${m + d}. Hỏi cô giáo bao nhiêu tuổi?`, age, `Tổng tuổi cả nhóm: ${m + d} × ${n + 1} = ${(m + d) * (n + 1)}. Tổng tuổi các bạn: ${m} × ${n} = ${m * n}. Tuổi cô: ${(m + d) * (n + 1)} − ${m * n} = ${age}.`, { unit: "tuổi" });
  }
} });

function perms(arr) {
  if (arr.length <= 1) return [arr];
  return arr.flatMap((x, i) => perms([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p]));
}

T.push({ id: "chu-so-dem-suy-luan", name: "Chữ số, đếm và suy luận", icon: "🕵️", adv: true, desc: "Lập số từ các chữ số, bài toán đếm, suy luận", gen() {
  const k = rnd(0, 9);
  if (k === 0) {
    const s = rnd(2, 17); let c = 0;
    for (let t = 1; t <= 9; t++) { const u = s - t; if (u >= 0 && u <= 9) c++; }
    return input(`Có bao nhiêu số có hai chữ số mà tổng hai chữ số của số đó bằng ${s}?`, c, `Thử lần lượt chữ số hàng chục từ 1 đến 9, chữ số hàng đơn vị là ${s} trừ đi chữ số hàng chục (phải từ 0 đến 9): có ${c} số.`);
  }
  if (k <= 3) {
    const size = rnd(3, 4), withZero = Math.random() < 0.4, pool = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, size - (withZero ? 1 : 0));
    const ds = withZero ? shuffle([...pool, 0]) : pool, all = perms(ds).filter((p) => p[0] !== 0).map((p) => Number(p.join("")));
    const wd = size === 3 ? "ba" : "bốn", list = ds.join(", "), t = rnd(0, 3);
    if (t === 0) return input(`Từ các chữ số ${list}, lập được bao nhiêu số có ${wd} chữ số khác nhau (mỗi chữ số dùng đúng một lần)?`, all.length, `Đếm các cách sắp xếp, loại các số bắt đầu bằng chữ số 0: có ${all.length} số.`);
    if (t === 1) return input(`Từ các chữ số ${list}, số lớn nhất có ${wd} chữ số khác nhau lập được (mỗi chữ số dùng đúng một lần) là số nào?`, Math.max(...all), `Xếp các chữ số theo thứ tự từ lớn đến bé: ${Math.max(...all)}.`);
    if (t === 2) return input(`Từ các chữ số ${list}, số bé nhất có ${wd} chữ số khác nhau lập được (mỗi chữ số dùng đúng một lần) là số nào?`, Math.min(...all), `Chữ số hàng cao nhất phải khác 0 và bé nhất có thể: ${Math.min(...all)}.`);
    const ev = all.filter((x) => x % 2 === 0);
    if (!ev.length) return this.gen();
    return input(`Từ các chữ số ${list}, số chẵn lớn nhất có ${wd} chữ số khác nhau lập được (mỗi chữ số dùng đúng một lần) là số nào?`, Math.max(...ev), `Chữ số hàng đơn vị phải chẵn, các hàng cao xếp lớn nhất có thể: ${Math.max(...ev)}.`);
  }
  if (k === 4) {
    const tn = rnd(2, 9), u = rnd(0, tn - 1), s = tn + u, d = tn - u;
    return input(`Tìm số có hai chữ số, biết tổng hai chữ số là ${s}, chữ số hàng chục lớn hơn chữ số hàng đơn vị ${d} đơn vị.`, tn * 10 + u, `Chữ số hàng chục: (${s} + ${d}) : 2 = ${tn}; chữ số hàng đơn vị: (${s} − ${d}) : 2 = ${u}.`);
  }
  if (k === 5) {
    const n = rnd(12, 999);
    return Math.random() < 0.5
      ? input(`Khi viết thêm chữ số 0 vào bên phải một số tự nhiên thì được số mới hơn số cũ ${fmt(9 * n)} đơn vị. Tìm số cũ.`, n, `Số mới gấp 10 lần số cũ, nên hơn 9 lần số cũ: ${fmt(9 * n)} : 9 = ${n}.`)
      : input(`Viết thêm chữ số 0 vào bên phải một số tự nhiên rồi cộng với số cũ được ${fmt(11 * n)}. Tìm số cũ.`, n, `Số mới gấp 10 lần số cũ, tổng bằng 11 lần số cũ: ${fmt(11 * n)} : 11 = ${n}.`);
  }
  if (k === 6) {
    const n = rnd(3, 14), t = rnd(0, 1);
    return t === 0
      ? input(`Trong buổi gặp mặt có ${n} bạn, mỗi bạn bắt tay với từng bạn khác đúng một lần. Hỏi có tất cả bao nhiêu cái bắt tay?`, n * (n - 1) / 2, `Mỗi bạn bắt tay ${n - 1} bạn, tính hai lần mỗi cái bắt tay: ${n} × ${n - 1} : 2 = ${n * (n - 1) / 2}.`, { unit: "cái" })
      : input(`Trên một đường thẳng có ${n} điểm phân biệt. Có bao nhiêu đoạn thẳng nối hai trong số các điểm đó?`, n * (n - 1) / 2, `Mỗi điểm nối với ${n - 1} điểm khác, mỗi đoạn tính hai lần: ${n} × ${n - 1} : 2 = ${n * (n - 1) / 2}.`, { unit: "đoạn" });
  }
  if (k === 7) {
    const a = rnd(2, 8), b = rnd(2, 8), c = rnd(2, 6);
    return Math.random() < 0.5
      ? input(`Lan có ${a} cái áo và ${b} cái quần khác nhau. Hỏi Lan có bao nhiêu cách chọn một bộ quần áo gồm một áo và một quần?`, a * b, `${a} × ${b} = ${a * b}.`, { unit: "cách" })
      : input(`Bình có ${a} chiếc mũ, ${b} cái áo và ${c} đôi giày khác nhau. Hỏi Bình có bao nhiêu cách chọn một mũ, một áo và một đôi giày?`, a * b * c, `${a} × ${b} × ${c} = ${a * b * c}.`, { unit: "cách" });
  }
  if (k === 8) {
    const d = rnd(2, 9), c = rnd(0, 1) ? 100 : 1000, cnt = [...Array(c * 9)].filter((_, i) => (i + c) % d === 0).length;
    return input(`Có bao nhiêu số có ${c === 100 ? "ba" : "bốn"} chữ số chia hết cho ${d}?`, cnt, `Số nhỏ nhất có ${c === 100 ? "ba" : "bốn"} chữ số chia hết cho ${d} là ${Math.ceil(c / d) * d} và số lớn nhất là ${Math.floor((c * 10 - 1) / d) * d}. Số các số = (${Math.floor((c * 10 - 1) / d) * d} − ${Math.ceil(c / d) * d}) : ${d} + 1 = ${cnt}.`);
  }
  const ds = [rnd(1, 9), rnd(0, 9), rnd(0, 9)], x = rnd(0, 8);
  const hits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => Number(`${ds[0]}${v}${ds[1]}`) % 9 === 0);
  if (hits.length !== 1) return this.gen();
  return input(`Tìm chữ số x để số ${ds[0]}x${ds[1]} chia hết cho 9.`, hits[0], `Số chia hết cho 9 khi tổng các chữ số chia hết cho 9: ${ds[0]} + x + ${ds[1]} chia hết cho 9, nên x = ${hits[0]}.`);
} });

MATH.grades[4] = { topics: T };
})();
