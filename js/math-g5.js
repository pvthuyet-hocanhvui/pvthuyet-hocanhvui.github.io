/* Toán lớp 5 – bám chương trình GDPT 2018 (Kết nối tri thức với cuộc sống) */
(function () {
const { rnd, pick, shuffle, fmt, f, choice, input, numChoice, near, names, rep, gcd, lcm, simplify } = MATH.u;

const r6 = (x) => Math.round(x * 1e6) / 1e6;
// Số thập phân ngẫu nhiên có p chữ số thập phân (tính bằng số nguyên rồi chia), đôi khi bỏ bớt chữ số cuối
const dec = (lo, hi, p, trim) => {
  const S = Math.pow(10, p);
  let v = rnd(Math.round(lo * S), Math.round(hi * S));
  if (p > 0 && v >= 20 && Math.random() < (trim === undefined ? 0.3 : trim)) v = Math.round(v / 10) * 10;
  return v / S;
};
const G = (...fs) => () => pick(fs)();
const fr = (n, d) => { const [a, b] = simplify(n, d); return b === 1 ? a : f(a, b); };
const eq = (n, d) => (simplify(n, d)[0] === n ? f(n, d) : `${f(n, d)} = ${fr(n, d)}`);
const mix = (w, n, d) => `${w} ${f(n, d)}`;
const ts = (h, m) => (h && m ? `${h} giờ ${m} phút` : h ? `${h} giờ` : `${m} phút`);
const tss = (m, s) => (m && s ? `${m} phút ${s} giây` : m ? `${m} phút` : `${s} giây`);
const two = () => { const a = pick(names); let b; do { b = pick(names); } while (b === a); return [a, b]; };
const tien = (x) => fmt(x) + " đồng";
const wrongsFrom = (arr, ans) => arr.filter((x) => x !== ans);

// ---------- 1. Ôn tập phân số ----------
const FD = [2, 3, 4, 5, 6, 8, 10, 12];
const pf = () => { const d = pick(FD); return [rnd(1, d - 1), d]; };
const twoFr = () => { for (;;) { const [a, b] = pf(), [c, d] = pf(); if (a * d !== c * b) return a * d > c * b ? [[a, b], [c, d]] : [[c, d], [a, b]]; } };
const coprimeN = (d) => { let n; do { n = rnd(1, d - 1); } while (gcd(n, d) !== 1); return n; };

const genPhanSo = G(
  () => { const [a, b] = pf(), [c, d] = pf(), l = lcm(b, d), n = a * (l / b) + c * (l / d);
    return input(`Tính: ${f(a, b)} + ${f(c, d)}\n(Viết kết quả là phân số tối giản hoặc số tự nhiên.)`, fr(n, l),
      `Quy đồng mẫu số chung ${l}: ${f(a * (l / b), l)} + ${f(c * (l / d), l)} = ${eq(n, l)}.`); },
  () => { const [[a, b], [c, d]] = twoFr(), l = lcm(b, d), n = a * (l / b) - c * (l / d);
    return input(`Tính: ${f(a, b)} − ${f(c, d)}\n(Viết kết quả là phân số tối giản hoặc số tự nhiên.)`, fr(n, l),
      `Quy đồng mẫu số chung ${l}: ${f(a * (l / b), l)} − ${f(c * (l / d), l)} = ${eq(n, l)}.`); },
  () => { const [a, b] = pf(), [c, d] = pf();
    return input(`Tính: ${f(a, b)} × ${f(c, d)}\n(Viết kết quả là phân số tối giản hoặc số tự nhiên.)`, fr(a * c, b * d),
      `Nhân tử với tử, mẫu với mẫu: ${eq(a * c, b * d)}.`); },
  () => { const [a, b] = pf(), [c, d] = pf();
    return input(`Tính: ${f(a, b)} : ${f(c, d)}\n(Viết kết quả là phân số tối giản hoặc số tự nhiên.)`, fr(a * d, b * c),
      `Chia hai phân số: nhân với phân số đảo ngược: ${f(a, b)} × ${f(d, c)} = ${eq(a * d, b * c)}.`); },
  () => { let m, n; do { m = rnd(1, 9); n = rnd(m + 1, 14); } while (gcd(m, n) !== 1); const g = rnd(2, 9);
    return input(`Rút gọn phân số ${f(g * m, g * n)} thành phân số tối giản.`, f(m, n),
      `Chia cả tử và mẫu cho ${g}: ${f(g * m, g * n)} = ${f(m, n)}.`); },
  () => { const w = rnd(1, 9), d = pick([3, 4, 5, 6, 7, 8, 9, 10]), n = coprimeN(d);
    return input(`Viết hỗn số ${mix(w, n, d)} thành phân số.`, f(w * d + n, d),
      `${w} × ${d} + ${n} = ${w * d + n}, vậy ${mix(w, n, d)} = ${f(w * d + n, d)}.`); },
  () => { const w = rnd(1, 9), d = pick([3, 4, 5, 6, 7, 8, 9, 10]), n = coprimeN(d), N = w * d + n;
    return choice(`Viết phân số ${f(N, d)} thành hỗn số.`, mix(w, n, d), [mix(w + 1, n, d), mix(w, d - n, d), mix(w + 2, n, d)],
      `${N} : ${d} được ${w} dư ${n}, nên ${f(N, d)} = ${mix(w, n, d)}.`); },
  () => { const d = pick([3, 4, 5, 6, 7, 8, 9, 10, 12]), n = rnd(1, d - 1), k = rnd(2, 15), N = d * k, name = pick(names);
    return input(`${name} có ${N} viên bi. ${name} cho bạn ${f(n, d)} số bi đó. ${name} đã cho bạn bao nhiêu viên bi?`, n * k,
      `${N} : ${d} × ${n} = ${n * k} (viên).`, { unit: "viên" }); },
  () => { const d = pick([3, 4, 5, 6, 8, 10]), n = rnd(1, d - 1), k = rnd(2, 12), name = pick(names);
    return input(`${f(n, d)} số quyển truyện của ${name} là ${n * k} quyển. ${name} có tất cả bao nhiêu quyển truyện?`, d * k,
      `${n * k} : ${n} × ${d} = ${d * k} (quyển).`, { unit: "quyển" }); },
  () => { const [a, b] = pf(); let c, d, ans;
    if (Math.random() < 0.3) { const k = rnd(2, 4); c = a * k; d = b * k; ans = "="; }
    else { [c, d] = pf(); if (a * d === c * b) { c = a * 2; d = b * 2; ans = "="; } else ans = a * d > c * b ? ">" : "<"; }
    return choice(`Chọn dấu thích hợp: ${f(a, b)} ? ${f(c, d)}`, ans, [">", "<", "="], `Quy đồng mẫu số để so sánh: ${f(a * d, b * d)} và ${f(c * b, b * d)}.`); },
  () => { const d = pick([4, 5, 6, 8, 10]), n = rnd(1, d - 1), k = rnd(2, 10), N = d * k, [x] = two();
    return input(`Lớp học có ${N} học sinh. ${f(n, d)} số học sinh tham gia câu lạc bộ vẽ. Số học sinh không tham gia là bao nhiêu?`, N - n * k,
      `Số bạn tham gia: ${N} : ${d} × ${n} = ${n * k}; không tham gia: ${N} − ${n * k} = ${N - n * k}.`, { unit: "học sinh" }); }
);

// ---------- 2. Số thập phân ----------
const PLACES = ["hàng chục", "hàng đơn vị", "hàng phần mười", "hàng phần trăm", "hàng phần nghìn"];
const PVAL = [10, 1, 0.1, 0.01, 0.001];
const digits5 = () => { for (;;) { const d = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5); if (d[0] && d[4]) return d; } };
const dstr = (d) => `${d[0]}${d[1]},${d[2]}${d[3]}${d[4]}`;
const U10 = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
const read2 = (n) => n < 10 ? U10[n]
  : n < 20 ? "mười" + (n % 10 ? " " + (n % 10 === 5 ? "lăm" : U10[n % 10]) : "")
  : U10[Math.floor(n / 10)] + " mươi" + (n % 10 ? " " + (n % 10 === 1 ? "mốt" : n % 10 === 5 ? "lăm" : U10[n % 10]) : "");
const readDec = (ip, ds) => `${read2(ip)} phẩy ` + (ds.length === 1 ? U10[+ds] : ds[0] === "0" ? "không " + U10[+ds[1]] : read2(+ds));
const randDecParts = () => { const ip = rnd(1, 99), p = rnd(1, 2); let ds; do { ds = String(rnd(1, Math.pow(10, p) - 1)).padStart(p, "0"); } while (ds.endsWith("0")); return [ip, ds]; };
const zs = (x) => { const s = fmt(x); return s + (s.includes(",") ? "0" : ",0"); };
const distinctDecs = (n, a, p) => { const s = new Set(); while (s.size < n) s.add(r6(a + rnd(1, Math.pow(10, p) - 1) / Math.pow(10, p))); return [...s]; };

const genSoThapPhan = G(
  () => { const d = digits5(), k = rnd(0, 4);
    return choice(`Trong số ${dstr(d)}, chữ số ${d[k]} thuộc hàng nào?`, PLACES[k], PLACES.filter((_, i) => i !== k), `Chữ số ${d[k]} đứng ở ${PLACES[k]}.`); },
  () => { const d = digits5(), k = rnd(0, 4);
    return input(`Số ${dstr(d)} có chữ số nào ở ${PLACES[k]}?`, d[k], `Đọc các hàng từ trái sang phải: ${PLACES.join(", ")}.`); },
  () => { const d = digits5(); let k; do { k = rnd(0, 4); } while (!d[k]);
    const others = [0, 1, 2, 3, 4].filter((i) => i !== k);
    return choice(`Giá trị của chữ số ${d[k]} trong số ${dstr(d)} là:`, fmt(r6(d[k] * PVAL[k])), shuffle(others).slice(0, 3).map((i) => fmt(r6(d[k] * PVAL[i]))),
      `Chữ số ${d[k]} ở ${PLACES[k]} nên có giá trị ${fmt(r6(d[k] * PVAL[k]))}.`); },
  () => { const t = rnd(1, 9), u = rnd(0, 9), a = rnd(0, 9), b = rnd(1, 9), v = t * 10 + u + (a * 10 + b) / 100;
    return input(`Viết số thập phân gồm: ${t} chục, ${u} đơn vị, ${a} phần mười, ${b} phần trăm.`, v, `${t * 10 + u} + ${a} phần mười + ${b} phần trăm = ${t * 10 + u} + ${fmt(a / 10)} + ${fmt(b / 100)} = ${fmt(v)}.`); },
  () => { const [ip, ds] = randDecParts(), s = ip + "," + ds;
    const wr = new Set(); while (wr.size < 3) { const [i2, d2] = randDecParts(); if (i2 + "," + d2 !== s) wr.add(readDec(i2, d2)); }
    return choice(`Số ${s} đọc là:`, readDec(ip, ds), [...wr], `Phần nguyên đọc trước, rồi đọc "phẩy", sau đó đọc phần thập phân.`); },
  () => { const [ip, ds] = randDecParts(), s = ip + "," + ds;
    const wr = new Set(); while (wr.size < 3) { const [i2, d2] = randDecParts(); if (i2 + "," + d2 !== s) wr.add(i2 + "," + d2); }
    return choice(`Số "${readDec(ip, ds)}" viết là:`, s, [...wr], `Viết phần nguyên, dấu phẩy, rồi phần thập phân.`); },
  () => { const a = rnd(1, 40), t = rnd(0, 2); let x, y, ans, X, Y;
    if (t === 0) { do { x = r6(a + rnd(1, 99) / 100); y = r6(a + rnd(1, 9) / 10); } while (x === y); X = fmt(x); Y = fmt(y); ans = x > y ? ">" : "<"; }
    else if (t === 1) { do { x = dec(1, 50, rnd(1, 3)); y = dec(1, 50, rnd(1, 3)); } while (x === y); X = fmt(x); Y = fmt(y); ans = x > y ? ">" : "<"; }
    else { x = dec(1, 50, rnd(0, 2), 0); X = fmt(x); Y = zs(x); if (Math.random() < 0.5) [X, Y] = [Y, X]; ans = "="; }
    return choice(`Chọn dấu thích hợp: ${X} ? ${Y}`, ans, [">", "<", "="], `So sánh phần nguyên trước, nếu bằng nhau thì so sánh lần lượt từng hàng ở phần thập phân.`); },
  () => { const a = rnd(1, 30), v = distinctDecs(4, a, 2), big = Math.random() < 0.5, ans = big ? Math.max(...v) : Math.min(...v);
    return choice(`Số nào ${big ? "lớn nhất" : "bé nhất"} trong các số sau: ${v.map(fmt).join("; ")}?`, ans, wrongsFrom(v, ans), `Các số có cùng phần nguyên, so sánh phần thập phân hàng phần mười, phần trăm.`); },
  () => { const a = rnd(1, 30), v = distinctDecs(4, a, 2), asc = [...v].sort((x, y) => x - y), up = Math.random() < 0.5, good = (up ? asc : [...asc].reverse()).map(fmt).join(" < ").replace(/ < /g, up ? " < " : " > ");
    const wr = new Set(); let tries = 0;
    while (wr.size < 3 && tries++ < 100) { const s = shuffle(v).map(fmt).join(up ? " < " : " > "); if (s !== good) wr.add(s); }
    return choice(`Sắp xếp các số ${v.map(fmt).join("; ")} theo thứ tự ${up ? "từ bé đến lớn" : "từ lớn đến bé"}:`, good, [...wr], `So sánh từng cặp số để sắp xếp.`); },
  () => { let N; const mode = rnd(0, 2);
    do { N = rnd(1000, 99999); } while (N % 10 === 0 || (mode < 2 && N % 100 === 0) || (mode === 0 && N % 1000 === 0));
    const v = N / 1000, ans = mode === 0 ? Math.floor((N + 500) / 1000) : mode === 1 ? Math.floor((N + 50) / 100) / 10 : Math.floor((N + 5) / 10) / 100;
    const what = ["số tự nhiên gần nhất (hàng đơn vị)", "hàng phần mười", "hàng phần trăm"][mode];
    return input(`Làm tròn số ${fmt(v)} đến ${what}.`, ans, `Nhìn chữ số ở hàng ngay sau: từ 5 trở lên thì làm tròn lên, bé hơn 5 thì giữ nguyên.`); },
  () => { const p = rnd(1, 3), d = Math.pow(10, p); let n; do { n = rnd(1, d * 2); } while (n % 10 === 0);
    return input(`Viết ${f(n, d)} dưới dạng số thập phân.`, r6(n / d), `Phân số thập phân có mẫu số ${d} nên có ${p} chữ số ở phần thập phân.`); },
  () => { const p = rnd(1, 2), d = Math.pow(10, p); let n; do { n = rnd(1, d * 3); } while (n % d === 0 || n % 10 === 0);
    return input(`Viết số thập phân ${fmt(n / d)} thành phân số tối giản.`, fr(n, d), `${fmt(n / d)} = ${f(n, d)}${fr(n, d) === f(n, d) ? "" : " = " + fr(n, d)}.`); },
  () => { const d = pick([2, 4, 5, 8, 20, 25, 50]), n = rnd(1, d * 2); let m = n; if (n % d === 0) m = n + 1;
    return input(`Viết phân số ${f(m, d)} dưới dạng số thập phân.`, r6(m / d), `${m} : ${d} = ${fmt(r6(m / d))}.`); }
);

// ---------- 3. Cộng, trừ số thập phân ----------
const genCongTru = () => {
  const p = rnd(1, 3);
  let a = dec(1, 99, p), b = dec(1, 99, p);
  while (a === b) b = dec(1, 99, p);
  const [x, y] = a >= b ? [a, b] : [b, a];
  const step = Math.pow(10, -p), [n1, n2] = two();
  return pick([
    () => input(`Tính: ${fmt(a)} + ${fmt(b)}`, r6(a + b), `${fmt(a)} + ${fmt(b)} = ${fmt(r6(a + b))}. Viết các số thẳng hàng dấu phẩy rồi cộng.`),
    () => input(`Tính: ${fmt(x)} − ${fmt(y)}`, r6(x - y), `${fmt(x)} − ${fmt(y)} = ${fmt(r6(x - y))}.`),
    () => numChoice(`Kết quả của ${fmt(a)} + ${fmt(b)} là:`, r6(a + b), `${fmt(a)} + ${fmt(b)} = ${fmt(r6(a + b))}.`, null, { step, min: 0 }),
    () => numChoice(`Kết quả của ${fmt(x)} − ${fmt(y)} là:`, r6(x - y), `${fmt(x)} − ${fmt(y)} = ${fmt(r6(x - y))}.`, null, { step, min: 0 }),
    () => { const c = dec(1, 40, p); const s = r6(a + b), v = r6(s - c); if (v <= 0) return input(`Tính: ${fmt(a)} + ${fmt(b)}`, s, `${fmt(a)} + ${fmt(b)} = ${fmt(s)}.`);
      return input(`Tính: ${fmt(a)} + ${fmt(b)} − ${fmt(c)}`, v, `${fmt(a)} + ${fmt(b)} = ${fmt(s)}; ${fmt(s)} − ${fmt(c)} = ${fmt(v)}.`); },
    () => input(`Tìm số thích hợp: ${fmt(a)} + ? = ${fmt(r6(a + b))}`, b, `Số cần tìm là ${fmt(r6(a + b))} − ${fmt(a)} = ${fmt(b)}.`),
    () => input(`Tìm số thích hợp: ${fmt(x)} − ? = ${fmt(r6(x - y))}`, y, `Số trừ là ${fmt(x)} − ${fmt(r6(x - y))} = ${fmt(y)}.`),
    () => input(`Sợi dây xanh dài ${fmt(a)} m, sợi dây đỏ dài ${fmt(b)} m. Cả hai sợi dây dài bao nhiêu mét?`, r6(a + b), `Lấy ${fmt(a)} + ${fmt(b)} = ${fmt(r6(a + b))} (m).`, { unit: "m" }),
    () => input(`${n1} cân nặng ${fmt(x)} kg, ${n2} nhẹ hơn ${n1} ${fmt(y)} kg. ${n2} cân nặng bao nhiêu ki-lô-gam?`, r6(x - y), `${fmt(x)} − ${fmt(y)} = ${fmt(r6(x - y))} (kg).`, { unit: "kg" }),
    () => { const c = dec(1, 50, p); return input(`Một bể có ba ngăn chứa lần lượt ${fmt(a)} lít, ${fmt(b)} lít và ${fmt(c)} lít nước. Cả bể chứa bao nhiêu lít nước?`, r6(a + b + c), `${fmt(a)} + ${fmt(b)} + ${fmt(c)} = ${fmt(r6(a + b + c))} (lít).`, { unit: "lít" }); },
    () => input(`Một mảnh vải dài ${fmt(x)} m. ${n1} cắt đi ${fmt(y)} m để may áo. Mảnh vải còn lại dài bao nhiêu mét?`, r6(x - y), `${fmt(x)} − ${fmt(y)} = ${fmt(r6(x - y))} (m).`, { unit: "m" })
  ])();
};

// ---------- 4. Nhân số thập phân ----------
const genNhan = G(
  () => { const k = pick([10, 100, 1000]), x = dec(1, 99, rnd(1, 3));
    return input(`Tính nhẩm: ${fmt(x)} × ${k}`, r6(x * k), `Nhân với ${k}: chuyển dấu phẩy sang bên phải ${String(k).length - 1} chữ số.`); },
  () => { const k = pick([10, 100, 1000]), x = dec(1, 99, rnd(1, 3)), ans = r6(x * k);
    return choice(`Chọn kết quả đúng: ${fmt(x)} × ${k} = ?`, ans, [r6(ans * 10), r6(ans / 10), r6(x * k / 100)].filter((v) => v !== ans), `Nhân với ${k}: chuyển dấu phẩy sang phải ${String(k).length - 1} chữ số.`); },
  () => { const lg = rnd(1, 3), k = Math.pow(10, -lg), x = dec(1, 999, rnd(0, 3 - lg), 0);
    return input(`Tính: ${fmt(x)} × ${fmt(k)}`, r6(x * k), `Nhân với ${fmt(k)} cũng là chia cho ${fmt(r6(1 / k))}: chuyển dấu phẩy sang trái ${lg} chữ số.`); },
  () => { const a = dec(1, 30, rnd(1, 2)), b = rnd(2, 9);
    return input(`Tính: ${fmt(a)} × ${b}`, r6(a * b), `Nhân như số tự nhiên rồi đặt dấu phẩy: ${fmt(a)} × ${b} = ${fmt(r6(a * b))}.`); },
  () => { const a = dec(1, 9, rnd(1, 2), 0), b = dec(1, 9, 1, 0);
    return input(`Tính: ${fmt(a)} × ${fmt(b)}`, r6(a * b), `Nhân như số tự nhiên, rồi đếm tổng số chữ số ở phần thập phân của hai thừa số để đặt dấu phẩy.`); },
  () => { const a = rnd(11, 99), b = rnd(11, 99), P = a * b;
    return input(`Biết ${a} × ${b} = ${P}. Hãy tính ${fmt(a / 10)} × ${fmt(b / 10)}.`, r6(P / 100), `${fmt(a / 10)} = ${a} : 10 và ${fmt(b / 10)} = ${b} : 10 nên tích mới giảm đi 10 × 10 = 100 lần so với ${P}: ${P} : 100 = ${fmt(r6(P / 100))}.`); },
  () => { const w = dec(2, 9, 2, 0), n = rnd(6, 24);
    return input(`Mỗi hộp sữa nặng ${fmt(w)} kg. ${n} hộp sữa như thế nặng bao nhiêu ki-lô-gam?`, r6(w * n), `${fmt(w)} × ${n} = ${fmt(r6(w * n))} (kg).`, { unit: "kg" }); },
  () => { const a = dec(2, 30, 1, 0), b = dec(2, 20, 1, 0);
    return input(`Một mảnh vườn hình chữ nhật có chiều dài ${fmt(a)} m, chiều rộng ${fmt(b)} m. Tính diện tích mảnh vườn.`, r6(a * b), `Diện tích = dài × rộng = ${fmt(a)} × ${fmt(b)} = ${fmt(r6(a * b))} (m²).`, { unit: "m²" }); },
  () => { const price = dec(5, 40, 1, 0), m = dec(2, 9, 1, 0), nm = pick(names);
    return input(`${nm} mua ${fmt(m)} kg cam, mỗi ki-lô-gam giá ${fmt(price)} nghìn đồng. ${nm} phải trả bao nhiêu nghìn đồng?`, r6(price * m), `${fmt(price)} × ${fmt(m)} = ${fmt(r6(price * m))} (nghìn đồng).`, { unit: "nghìn đồng" }); },
  () => { const a = dec(1, 50, 2, 0.2), k = rnd(2, 9);
    return numChoice(`${fmt(a)} × ${k} = ?`, r6(a * k), `Nhân như số tự nhiên rồi đặt dấu phẩy: ${fmt(r6(a * k))}.`, null, { step: 0.01, min: 0 }); }
);

// ---------- 5. Chia số thập phân ----------
const genChia = G(
  () => { const lg = rnd(1, 3), k = Math.pow(10, lg), x = dec(1, 999, rnd(0, 3 - lg), 0);
    return input(`Tính nhẩm: ${fmt(x)} : ${k}`, r6(x / k), `Chia cho ${k}: chuyển dấu phẩy sang bên trái ${lg} chữ số.`); },
  () => { const d = rnd(2, 9), q = dec(1, 30, rnd(1, 2), 0), n = r6(q * d);
    return input(`Tính: ${fmt(n)} : ${d}`, q, `${fmt(n)} : ${d} = ${fmt(q)}.`); },
  () => { const d = pick([2, 4, 5, 8, 20, 25]); let n; do { n = rnd(3, 200); } while (n % d === 0);
    return input(`Tính: ${n} : ${d} (thương là số thập phân)`, r6(n / d), `Chia ${n} cho ${d}, thêm dấu phẩy và chữ số 0 vào số bị chia để chia tiếp: ${fmt(r6(n / d))}.`); },
  () => { const D = rnd(2, 99) / 10, q = rnd(2, 30), n = r6(D * q);
    return input(`Tính: ${fmt(n)} : ${fmt(D)}`, q, Number.isInteger(D) ? `${fmt(n)} : ${fmt(D)} = ${q}.` : `Nhân cả số bị chia và số chia với 10 để số chia thành số tự nhiên: ${fmt(r6(n * 10))} : ${fmt(r6(D * 10))} = ${q}.`); },
  () => { const D = pick([0.1, 0.01, 0.5, 0.25, 0.2, 0.05]), m = r6(1 / D), x = dec(1, 99, 1);
    return input(`Tính: ${fmt(x)} : ${fmt(D)}`, r6(x * m), `Chia cho ${fmt(D)} cũng là nhân với ${fmt(m)}: ${fmt(x)} × ${fmt(m)} = ${fmt(r6(x * m))}.`); },
  () => { const q = rnd(11, 99), D = rnd(11, 40), P = q * D;
    return input(`Biết ${P} : ${D} = ${q}. Hãy tính ${fmt(P / 10)} : ${fmt(D / 10)}.`, q, `Số bị chia và số chia cùng giảm 10 lần nên thương không đổi: ${q}.`); },
  () => { const q = dec(1, 9, 2, 0), n = rnd(3, 9), t = r6(q * n), nm = pick(names);
    return input(`${nm} chia đều ${fmt(t)} kg gạo vào ${n} túi. Mỗi túi có bao nhiêu ki-lô-gam gạo?`, q, `${fmt(t)} : ${n} = ${fmt(q)} (kg).`, { unit: "kg" }); },
  () => { const piece = pick([0.2, 0.25, 0.4, 0.5, 0.75, 1.2, 1.5, 2.5]), c = rnd(4, 30), t = r6(piece * c);
    return input(`Một sợi dây dài ${fmt(t)} m được cắt thành các đoạn bằng nhau, mỗi đoạn dài ${fmt(piece)} m. Được bao nhiêu đoạn?`, c, `${fmt(t)} : ${fmt(piece)} = ${c} (đoạn).`, { unit: "đoạn" }); },
  () => { const d = rnd(2, 9), q = dec(1, 20, 2, 0), n = r6(q * d);
    return numChoice(`Kết quả của ${fmt(n)} : ${d} là:`, q, `${fmt(n)} : ${d} = ${fmt(q)}.`, null, { step: 0.01, min: 0 }); }
);

// ---------- 6. Đổi đơn vị đo ----------
const SYS = {
  len: [["km", 3], ["hm", 2], ["dam", 1], ["m", 0], ["dm", -1], ["cm", -2], ["mm", -3]],
  mass: [["tấn", 3], ["tạ", 2], ["yến", 1], ["kg", 0], ["g", -3]],
  area: [["km²", 6], ["hm²", 4], ["dam²", 2], ["m²", 0], ["dm²", -2], ["cm²", -4], ["mm²", -6]],
  vol: [["m³", 0], ["dm³", -3], ["cm³", -6]]
};
const pickPair = (key, maxUp, maxDown) => {
  const S = SYS[key]; let i, j, d;
  do { i = rnd(0, S.length - 1); j = rnd(0, S.length - 1); d = S[i][1] - S[j][1]; } while (i === j || d > maxUp || d < -maxDown);
  return [S[i][0], S[j][0], d];
};
const pow10 = (d) => (d >= 0 ? Math.pow(10, d) : 1 / Math.pow(10, -d));
const sysName = { len: "độ dài", mass: "khối lượng", area: "diện tích", vol: "thể tích" };

const genDoiDonVi = G(
  () => { const key = pick(["len", "len", "mass", "mass", "area", "area", "vol"]), [A, B, d] = pickPair(key, 4, 3);
    const v = d > 0 ? dec(1, 60, rnd(0, 2)) : rnd(5, 9999), ans = r6(v * pow10(d));
    return input(`Điền số thích hợp: ${fmt(v)} ${A} = ? ${B}`, ans,
      d > 0 ? `1 ${A} = ${fmt(pow10(d))} ${B}, nên nhân với ${fmt(pow10(d))}.` : `${fmt(pow10(-d))} ${A} = 1 ${B}, nên chia cho ${fmt(pow10(-d))}.`, { unit: B }); },
  () => { const key = pick(["len", "mass", "area", "vol"]), [A, B, d] = pickPair(key, 3, 0), v = dec(1, 50, 1, 0), w = r6(v * pow10(d)), rel = pick([-1, 0, 1]);
    const w2 = rel === 0 ? w : r6(w + rel * rnd(1, 9)), ans = w > w2 ? ">" : w < w2 ? "<" : "=";
    return choice(`Điền dấu thích hợp (${sysName[key]}): ${fmt(v)} ${A} ? ${fmt(w2)} ${B}`, ans, [">", "<", "="], `${fmt(v)} ${A} = ${fmt(w)} ${B}, so sánh với ${fmt(w2)} ${B}.`); },
  () => pick([
    () => { const a = rnd(1, 30), b = rnd(1, 99); return input(`${a} m ${b} cm = ? m`, r6(a + b / 100), `${b} cm = ${fmt(b / 100)} m, vậy ${a} m ${b} cm = ${fmt(r6(a + b / 100))} m.`, { unit: "m" }); },
    () => { const a = rnd(1, 20), b = rnd(1, 999); return input(`${a} kg ${b} g = ? kg`, r6(a + b / 1000), `${b} g = ${fmt(b / 1000)} kg.`, { unit: "kg" }); },
    () => { const a = rnd(1, 40), b = rnd(1, 999); return input(`${a} km ${b} m = ? km`, r6(a + b / 1000), `${b} m = ${fmt(b / 1000)} km.`, { unit: "km" }); },
    () => { const a = rnd(1, 9), b = rnd(1, 99) * 10; return input(`${a} tấn ${b} kg = ? tấn`, r6(a + b / 1000), `${b} kg = ${fmt(b / 1000)} tấn.`, { unit: "tấn" }); },
    () => { const h = rnd(1, 5), m = 3 * rnd(1, 19); return input(`${h} giờ ${m} phút = ? giờ`, r6(h + m / 60), `${m} phút = ${fmt(m / 60)} giờ.`, { unit: "giờ" }); },
    () => { const x = rnd(1, 60) / 20; return input(`${fmt(x)} giờ = ? phút`, r6(x * 60), `${fmt(x)} × 60 = ${fmt(r6(x * 60))} (phút).`, { unit: "phút" }); },
    () => { const a = rnd(1, 6), b = rnd(1, 23); return input(`${a} ngày ${b} giờ = ? giờ`, a * 24 + b, `1 ngày = 24 giờ nên ${a} ngày = ${a * 24} giờ.`, { unit: "giờ" }); },
    () => { const a = rnd(1, 9), b = rnd(1, 59); return input(`${a} phút ${b} giây = ? giây`, a * 60 + b, `${a} phút = ${a * 60} giây.`, { unit: "giây" }); },
    () => { const a = rnd(1, 9), b = rnd(1, 11); return input(`${a} năm ${b} tháng = ? tháng`, a * 12 + b, `1 năm = 12 tháng nên ${a} năm = ${a * 12} tháng.`, { unit: "tháng" }); },
    () => { const m = 3 * rnd(5, 80); return input(`${m} phút = ? giờ`, r6(m / 60), `${m} : 60 = ${fmt(r6(m / 60))} (giờ).`, { unit: "giờ" }); },
    () => { const x = dec(1, 50, 1, 0); return input(`${fmt(x)} ha = ? m²`, r6(x * 10000), `1 ha = 10 000 m² nên nhân với 10 000: ${fmt(x)} × 10 000 = ${fmt(r6(x * 10000))}.`, { unit: "m²" }); },
    () => { const v = rnd(1, 500) * 100; return input(`${fmt(v)} m² = ? ha`, r6(v / 10000), `1 ha = 10 000 m² nên chia cho 10 000.`, { unit: "ha" }); },
    () => { const x = dec(1, 20, 2, 0); return input(`${fmt(x)} m³ = ? lít`, r6(x * 1000), `1 m³ = 1000 lít nên nhân với 1000: ${fmt(x)} × 1000 = ${fmt(r6(x * 1000))}.`, { unit: "lít" }); },
    () => { const v = rnd(1, 500) * 10; return input(`${fmt(v)} lít = ? m³`, r6(v / 1000), `1000 lít = 1 m³ nên chia cho 1000.`, { unit: "m³" }); },
    () => { const x = dec(1, 9, 2, 0); return input(`${fmt(x)} lít = ? ml`, r6(x * 1000), `1 lít = 1000 ml nên nhân với 1000: ${fmt(x)} × 1000 = ${fmt(r6(x * 1000))}.`, { unit: "ml" }); }
  ])()
);

// ---------- 7. Tỉ số phần trăm ----------
const PCT_B = [20, 25, 40, 50, 60, 80, 100, 120, 125, 150, 200, 250, 300, 400, 500];
const pctPair = () => { for (;;) { const b = pick(PCT_B), p = rnd(1, 99), a = p * b / 100; if (Number.isInteger(a) && a > 0) return [a, b, p]; } };
const CTX = [
  ["Lớp 5A có", "học sinh", "em là học sinh nữ", "học sinh nữ"],
  ["Trong vườn có", "cây ăn quả", "cây là cây cam", "cây cam"],
  ["Cửa hàng nhập về", "kg gạo", "kg gạo đã bán", "gạo đã bán"],
  ["Trường có", "học sinh", "em đạt học sinh giỏi", "học sinh giỏi"]
];

const genPhanTram = G(
  () => { const [a, b, p] = pctPair(); return input(`Tìm tỉ số phần trăm của ${a} và ${b}.`, p, `${a} : ${b} = ${fmt(r6(a / b))} = ${p}%.`, { unit: "%" }); },
  () => { const [a, b, p] = pctPair(), [h, u, part, what] = pick(CTX);
    return input(`${h} ${b} ${u}, trong đó có ${a} ${part}. Tỉ số phần trăm của số ${what} so với tổng số ${u} là bao nhiêu?`, p, `${a} : ${b} = ${fmt(r6(a / b))} = ${p}%.`, { unit: "%" }); },
  () => { const p = rnd(1, 99), N = rnd(1, 40) * 10;
    return input(`Tính ${p}% của ${N}.`, r6(N * p / 100), `${N} × ${p} : 100 = ${fmt(r6(N * p / 100))}.`); },
  () => { const p = pick([5, 10, 12, 15, 20, 25, 30, 40, 45, 60, 75, 80]), N = rnd(2, 60) * 20, [n1] = two();
    return input(`Một cửa hàng có ${N} kg gạo, đã bán được ${p}% số gạo đó. Hỏi cửa hàng đã bán được bao nhiêu ki-lô-gam gạo?`, r6(N * p / 100), `${N} × ${p} : 100 = ${fmt(r6(N * p / 100))} (kg).`, { unit: "kg" }); },
  () => { const p = pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80]), N = rnd(1, 20) * 20;
    return input(`Lớp học có ${N} học sinh, ${p}% số học sinh đạt loại giỏi. Số học sinh chưa đạt loại giỏi là bao nhiêu?`, N - N * p / 100, `Số học sinh giỏi: ${N * p / 100}; còn lại: ${N} − ${N * p / 100} = ${N - N * p / 100}.`, { unit: "học sinh" }); },
  () => { let p, N; do { p = rnd(2, 95); N = rnd(2, 40) * 10; } while ((N * p) % 100 !== 0); const A = N * p / 100;
    return input(`${p}% của một số là ${A}. Tìm số đó.`, N, `Số đó là ${A} : ${p} × 100 = ${N}.`); },
  () => { const b = pick([2, 4, 5, 10, 20, 25, 50]), a = rnd(1, b * 2), v = a * 100 / b;
    return input(`Viết ${f(a, b)} dưới dạng tỉ số phần trăm.`, v, `${f(a, b)} = ${f(v, 100)} = ${v}%.`, { unit: "%" }); },
  () => { const n = rnd(1, 199); const v = n / 100; return input(`Viết số thập phân ${fmt(v)} dưới dạng tỉ số phần trăm.`, n, `${fmt(v)} = ${f(n, 100)} = ${n}%.`, { unit: "%" }); },
  () => { const p = rnd(1, 99); return input(`Viết ${p}% dưới dạng số thập phân.`, r6(p / 100), `${p}% = ${f(p, 100)} = ${fmt(r6(p / 100))}.`); },
  () => { const p = rnd(1, 99); return input(`Viết ${p}% dưới dạng phân số tối giản.`, fr(p, 100), `${p}% = ${f(p, 100)} = ${fr(p, 100)}.`); },
  () => { const a = rnd(2, 9) * 5, b = rnd(2, 9) * 5, c = rnd(1, 4) * 5; let rest = 100 - a - b - c;
    if (rest <= 0) return input(`Hai bạn chia nhau một số tiền. Bạn A nhận ${a}%. Bạn B nhận bao nhiêu phần trăm?`, 100 - a, `100% − ${a}% = ${100 - a}%.`, { unit: "%" });
    return input(`Cả lớp bình chọn môn học yêu thích: Toán ${a}%, Tiếng Việt ${b}%, Tiếng Anh ${c}%, còn lại là môn khác. Môn khác chiếm bao nhiêu phần trăm?`, rest, `100% − ${a}% − ${b}% − ${c}% = ${rest}%.`, { unit: "%" }); },
  () => { const p = pick([10, 20, 25, 50, 75]), N = pick([40, 80, 120, 160, 200, 240, 400]);
    return numChoice(`${p}% của ${N} là bao nhiêu?`, N * p / 100, `${N} × ${p} : 100 = ${N * p / 100}.`, null, { step: pick([1, 5, 10]), min: 1 }); }
);

// ---------- 8. Bài toán tỉ lệ ----------
const OBJS = ["quyển vở", "cái bút", "hộp bánh", "m vải", "kg gạo", "kg cam"];
const WORKS = [
  ["công nhân", "làm xong một đoạn đường", "ngày"],
  ["bạn", "tưới xong một vườn rau", "phút"],
  ["máy bơm", "bơm đầy một bể bơi", "giờ"],
  ["xe tải", "chuyển hết một kho hàng", "ngày"]
];
const genTiLe = G(
  () => { const o = pick(OBJS), u = rnd(2, 50) * 500, n1 = rnd(2, 9); let n2; do { n2 = rnd(2, 15); } while (n2 === n1);
    return input(`Mua ${n1} ${o} hết ${tien(n1 * u)}. Hỏi mua ${n2} ${o} như thế hết bao nhiêu tiền?`, n2 * u, `Giá 1 ${o}: ${fmt(n1 * u)} : ${n1} = ${fmt(u)} (đồng); ${n2} ${o}: ${fmt(u)} × ${n2} = ${fmt(n2 * u)} (đồng).`, { unit: "đồng" }); },
  () => { const o = pick(OBJS), u = rnd(2, 50) * 500, n1 = rnd(3, 12);
    return input(`Mua ${n1} ${o} hết ${tien(n1 * u)}. Hỏi giá tiền của 1 ${o} là bao nhiêu?`, u, `${fmt(n1 * u)} : ${n1} = ${fmt(u)} (đồng).`, { unit: "đồng" }); },
  () => { const v = rnd(3, 9) * 10, t1 = rnd(2, 4), t2 = t1 + rnd(1, 5);
    return input(`Một ô tô đi đều ${t1} giờ được ${v * t1} km. Cũng với vận tốc đó, ô tô đi ${t2} giờ được bao nhiêu ki-lô-mét?`, v * t2, `Mỗi giờ đi được ${v * t1} : ${t1} = ${v} (km); ${t2} giờ đi được ${v} × ${t2} = ${v * t2} (km).`, { unit: "km" }); },
  () => { const w = dec(0.5, 6, 1, 0), n1 = rnd(2, 8), n2 = n1 + rnd(2, 9);
    return input(`${n1} m dây thép nặng ${fmt(r6(w * n1))} kg. Hỏi ${n2} m dây thép cùng loại nặng bao nhiêu ki-lô-gam?`, r6(w * n2), `1 m nặng ${fmt(r6(w * n1))} : ${n1} = ${fmt(w)} (kg); ${n2} m nặng ${fmt(r6(w * n2))} kg.`, { unit: "kg" }); },
  () => { const [who, job, unit] = pick(WORKS); let n1, n2, d1, W;
    do { n1 = pick([2, 3, 4, 5, 6, 8, 10, 12]); n2 = rnd(2, 15); d1 = rnd(2, 20); W = n1 * d1; } while (n1 === n2 || W % n2 !== 0);
    return input(`${n1} ${who} ${job} trong ${d1} ${unit}. Hỏi ${n2} ${who} (làm việc với năng suất như nhau) làm xong việc đó trong bao nhiêu ${unit}?`, W / n2, `Tổng khối lượng việc: ${n1} × ${d1} = ${W} (${who}-${unit}); ${n2} ${who} làm: ${W} : ${n2} = ${W / n2} (${unit}).`, { unit }); },
  () => { const N = pick([100, 200, 500, 1000, 2000, 5000, 10000]), x = rnd(2, 30), m = r6(x * N / 100);
    if (N <= 10000 && Math.random() < 0.5) return input(`Trên bản đồ tỉ lệ 1 : ${N}, khoảng cách giữa hai điểm A và B là ${x} cm. Trên thực tế, A cách B bao nhiêu mét?`, m, `${x} × ${N} = ${fmt(x * N)} cm = ${fmt(m)} m.`, { unit: "m" });
    return input(`Trên bản đồ tỉ lệ 1 : ${N}, hai điểm C và D cách nhau ${fmt(m)} m ngoài thực tế. Trên bản đồ, đoạn CD dài bao nhiêu xăng-ti-mét?`, x, `${fmt(m)} m = ${fmt(m * 100)} cm; ${fmt(m * 100)} : ${N} = ${x} (cm).`, { unit: "cm" }); },
  () => { const N = pick([50000, 100000, 20000]), x = rnd(2, 30), km = r6(x * N / 100000);
    return input(`Bản đồ có tỉ lệ 1 : ${fmt(N)}. Quãng đường từ nhà đến trường vẽ trên bản đồ dài ${x} cm. Quãng đường thực tế dài bao nhiêu ki-lô-mét?`, km, `${x} × ${fmt(N)} = ${fmt(x * N)} cm = ${fmt(km)} km.`, { unit: "km" }); },
  () => { const a = rnd(1, 6), b = rnd(a + 1, 9), k = rnd(2, 12), S = k * (a + b), lg = Math.random() < 0.5;
    return input(`Tổng của hai số là ${S}. Tỉ số của hai số là ${a}:${b} (số thứ nhất là ${a} phần, số thứ hai là ${b} phần). Tìm số ${lg ? "lớn" : "bé"}.`, lg ? k * b : k * a, `Tổng số phần: ${a} + ${b} = ${a + b}; mỗi phần: ${S} : ${a + b} = ${k}; số ${lg ? "lớn" : "bé"} có ${lg ? b : a} phần: ${k} × ${lg ? b : a} = ${lg ? k * b : k * a}.`); },
  () => { const a = rnd(1, 6), b = rnd(a + 1, 9), k = rnd(2, 12), D = k * (b - a);
    return input(`Hiệu của hai số là ${D}. Tỉ số của số bé và số lớn là ${a}:${b}. Tìm số lớn.`, k * b, `Hiệu số phần: ${b} − ${a} = ${b - a}; mỗi phần: ${D} : ${b - a} = ${k}; số lớn có ${b} phần: ${k} × ${b} = ${k * b}.`); },
  () => { let a, b; do { a = rnd(2, 40); b = rnd(2, 40); } while (a === b || gcd(a, b) === 1);
    return input(`Tìm tỉ số của ${a} và ${b} (viết dưới dạng phân số tối giản).`, fr(a, b), `${a} : ${b} = ${eq(a, b)}.`); }
);

// ---------- 9. Hình tam giác, hình thang ----------
const genTamGiacThang = G(
  () => { const a = rnd(3, 30), h = rnd(2, 24); return input(`Một hình tam giác có độ dài đáy ${a} cm và chiều cao tương ứng ${h} cm. Tính diện tích hình tam giác đó.`, a * h / 2, `S = đáy × chiều cao : 2 = ${a} × ${h} : 2 = ${fmt(a * h / 2)} (cm²).`, { unit: "cm²" }); },
  () => { const a = dec(2, 20, 1, 0), h = rnd(1, 12) * 2; return input(`Tam giác ABC có cạnh đáy BC = ${fmt(a)} m và chiều cao AH = ${h} m. Diện tích tam giác ABC là bao nhiêu mét vuông?`, r6(a * h / 2), `S = ${fmt(a)} × ${h} : 2 = ${fmt(r6(a * h / 2))} (m²).`, { unit: "m²" }); },
  () => { const a = rnd(4, 40), h = rnd(3, 30);
    return input(`Một mảnh đất hình tam giác có đáy ${a} m, chiều cao ${h} m. Diện tích mảnh đất là bao nhiêu mét vuông?`, a * h / 2, `${a} × ${h} : 2 = ${fmt(a * h / 2)} (m²).`, { unit: "m²" }); },
  () => { const a = rnd(3, 20), h = rnd(3, 20), S = a * h / 2;
    return input(`Tam giác có diện tích ${fmt(S)} cm² và cạnh đáy ${a} cm. Tính chiều cao tương ứng với đáy đó.`, h, `Chiều cao = diện tích × 2 : đáy = ${fmt(S)} × 2 : ${a} = ${h} (cm).`, { unit: "cm" }); },
  () => { const a = rnd(3, 20), h = rnd(3, 20), S = a * h / 2;
    return input(`Tam giác có diện tích ${fmt(S)} dm² và chiều cao ${h} dm. Tính độ dài cạnh đáy tương ứng.`, a, `Cạnh đáy = diện tích × 2 : chiều cao = ${fmt(S)} × 2 : ${h} = ${a} (dm).`, { unit: "dm" }); },
  () => { const a = rnd(3, 15), b = rnd(3, 15); return input(`Tam giác vuông có hai cạnh góc vuông dài ${a} cm và ${b} cm. Tính diện tích tam giác vuông đó.`, a * b / 2, `Hai cạnh góc vuông là đáy và chiều cao: ${a} × ${b} : 2 = ${fmt(a * b / 2)} (cm²).`, { unit: "cm²" }); },
  () => { const k1 = rnd(2, 4), k2 = rnd(1, 4); return input(`Một tam giác có đáy tăng lên ${k1} lần và chiều cao tăng lên ${k2} lần. Diện tích tam giác mới gấp diện tích tam giác cũ bao nhiêu lần?`, k1 * k2, `Diện tích tỉ lệ với tích đáy × chiều cao nên gấp ${k1} × ${k2} = ${k1 * k2} lần.`, { unit: "lần" }); },
  () => { const a = rnd(3, 25), b = rnd(a + 1, 30), h = rnd(2, 20); return input(`Hình thang có đáy bé ${a} cm, đáy lớn ${b} cm, chiều cao ${h} cm. Tính diện tích hình thang đó.`, (a + b) * h / 2, `S = (đáy lớn + đáy bé) × chiều cao : 2 = (${b} + ${a}) × ${h} : 2 = ${fmt((a + b) * h / 2)} (cm²).`, { unit: "cm²" }); },
  () => { const a = dec(2, 20, 1, 0), b = r6(a + rnd(1, 15)), h = rnd(1, 10) * 2; return input(`Một thửa ruộng hình thang có đáy bé ${fmt(a)} m, đáy lớn ${fmt(b)} m, chiều cao ${h} m. Diện tích thửa ruộng là bao nhiêu mét vuông?`, r6((a + b) * h / 2), `(${fmt(a)} + ${fmt(b)}) × ${h} : 2 = ${fmt(r6((a + b) * h / 2))} (m²).`, { unit: "m²" }); },
  () => { const a = rnd(3, 20), b = rnd(a + 1, 28), h = rnd(2, 15), S = (a + b) * h / 2; if (!Number.isInteger(S)) return input(`Hình thang có hai đáy là ${a} cm và ${b} cm, chiều cao ${h} cm. Tính diện tích.`, S, `(${a} + ${b}) × ${h} : 2 = ${fmt(S)} (cm²).`, { unit: "cm²" });
    return input(`Hình thang có diện tích ${S} cm², hai đáy dài ${a} cm và ${b} cm. Tính chiều cao của hình thang.`, h, `Chiều cao = ${S} × 2 : (${a} + ${b}) = ${h} (cm).`, { unit: "cm" }); },
  () => { let a, b, h; do { a = rnd(3, 20); b = rnd(a + 1, 30); h = rnd(2, 16); } while (((a + b) * h) % 2);
    const S = (a + b) * h / 2;
    return input(`Hình thang có diện tích ${S} cm², chiều cao ${h} cm, đáy lớn ${b} cm. Tính độ dài đáy bé.`, a, `Tổng hai đáy = ${S} × 2 : ${h} = ${S * 2 / h} cm; đáy bé = ${S * 2 / h} − ${b} = ${a} (cm).`, { unit: "cm" }); },
  () => { const a = rnd(2, 12), h = rnd(2, 10) * 2; return input(`Một hình thang có đáy bé ${a} cm, đáy lớn gấp đôi đáy bé, chiều cao ${h} cm. Tính diện tích hình thang.`, (a + 2 * a) * h / 2, `Đáy lớn = ${2 * a} cm; S = (${2 * a} + ${a}) × ${h} : 2 = ${(a + 2 * a) * h / 2} (cm²).`, { unit: "cm²" }); }
);

// ---------- 10. Hình tròn ----------
const PI = 3.14;
const genHinhTron = G(
  () => { const r = rnd(10, 150) / 10, C = r6(r * 2 * PI); return input(`Hình tròn có bán kính ${fmt(r)} cm. Tính chu vi hình tròn đó (π = 3,14).`, C, `C = r × 2 × 3,14 = ${fmt(r)} × 2 × 3,14 = ${fmt(C)} (cm).`, { unit: "cm" }); },
  () => { const d = rnd(10, 400) / 10, C = r6(d * PI); return input(`Một đường tròn có đường kính ${fmt(d)} m. Chu vi của đường tròn là bao nhiêu mét? (π = 3,14)`, C, `C = d × 3,14 = ${fmt(d)} × 3,14 = ${fmt(C)} (m).`, { unit: "m" }); },
  () => { const r = rnd(2, 40) / 2, S = r6(r * r * PI); return input(`Tính diện tích hình tròn có bán kính ${fmt(r)} cm (π = 3,14).`, S, `S = r × r × 3,14 = ${fmt(r)} × ${fmt(r)} × 3,14 = ${fmt(S)} (cm²).`, { unit: "cm²" }); },
  () => { const d = rnd(2, 30), r = d / 2, S = r6(r * r * PI); return input(`Một cái đĩa hình tròn có đường kính ${d} cm. Tính diện tích mặt đĩa (π = 3,14).`, S, `Bán kính ${fmt(r)} cm; S = ${fmt(r)} × ${fmt(r)} × 3,14 = ${fmt(S)} (cm²).`, { unit: "cm²" }); },
  () => { const r = rnd(1, 30), C = r6(r * 2 * PI); return input(`Chu vi một hình tròn là ${fmt(C)} cm. Tính bán kính hình tròn đó (π = 3,14).`, r, `r = C : 2 : 3,14 = ${fmt(C)} : 6,28 = ${r} (cm).`, { unit: "cm" }); },
  () => { const d = rnd(2, 30), C = r6(d * PI); return input(`Chu vi một bánh xe là ${fmt(C)} cm. Tính đường kính của bánh xe (π = 3,14).`, d, `d = C : 3,14 = ${fmt(C)} : 3,14 = ${d} (cm).`, { unit: "cm" }); },
  () => { const r = rnd(1, 20), S = r6(r * r * PI); return input(`Một hình tròn có diện tích ${fmt(S)} cm². Tính bán kính hình tròn đó (π = 3,14).`, r, `r × r = ${fmt(S)} : 3,14 = ${r * r}, mà ${r} × ${r} = ${r * r} nên r = ${r} (cm).`, { unit: "cm" }); },
  () => { const d = pick([40, 50, 60, 70, 80, 90, 100]), n = rnd(10, 100), len = r6(d * PI * n / 100);
    return input(`Bánh xe đạp có đường kính ${d} cm. Bánh xe lăn ${n} vòng trên đường thì đi được bao nhiêu mét? (π = 3,14)`, len, `Chu vi bánh xe: ${d} × 3,14 = ${fmt(r6(d * PI))} cm; ${n} vòng: ${fmt(r6(d * PI * n))} cm = ${fmt(len)} m.`, { unit: "m" }); },
  () => { const k = rnd(2, 4), w = pick(["chu vi", "diện tích"]);
    return input(`Nếu bán kính một hình tròn tăng lên ${k} lần thì ${w} hình tròn đó tăng lên bao nhiêu lần?`, w === "chu vi" ? k : k * k, w === "chu vi" ? `Chu vi tỉ lệ với bán kính nên tăng ${k} lần.` : `Diện tích tỉ lệ với bán kính × bán kính nên tăng ${k} × ${k} = ${k * k} lần.`, { unit: "lần" }); },
  () => { const r = rnd(2, 40) / 2, C = r6(r * 2 * PI); return numChoice(`Hình tròn bán kính ${fmt(r)} dm có chu vi là bao nhiêu đề-xi-mét? (π = 3,14)`, C, `C = ${fmt(r)} × 2 × 3,14 = ${fmt(C)} (dm).`, null, { step: pick([0.1, 0.5, 1]), min: 1 }); }
);

// ---------- 11. Hình hộp chữ nhật, hình lập phương ----------
const dimv = () => (Math.random() < 0.25 ? dec(2, 15, 1, 0) : rnd(2, 20));
const genHinhHop = G(
  () => { const a = dimv(), b = dimv(), h = dimv(), s = r6((a + b) * 2 * h); return input(`Hình hộp chữ nhật có chiều dài ${fmt(a)} cm, chiều rộng ${fmt(b)} cm, chiều cao ${fmt(h)} cm. Tính diện tích xung quanh.`, s, `Sxq = (dài + rộng) × 2 × cao = (${fmt(a)} + ${fmt(b)}) × 2 × ${fmt(h)} = ${fmt(s)} (cm²).`, { unit: "cm²" }); },
  () => { const a = dimv(), b = dimv(), h = dimv(), sx = r6((a + b) * 2 * h), st = r6(sx + 2 * a * b); return input(`Hình hộp chữ nhật có chiều dài ${fmt(a)} dm, chiều rộng ${fmt(b)} dm, chiều cao ${fmt(h)} dm. Tính diện tích toàn phần.`, st, `Sxq = (${fmt(a)} + ${fmt(b)}) × 2 × ${fmt(h)} = ${fmt(sx)}; diện tích hai đáy: 2 × ${fmt(a)} × ${fmt(b)} = ${fmt(r6(2 * a * b))}; Stp = Sxq + diện tích hai đáy = ${fmt(sx)} + ${fmt(r6(2 * a * b))} = ${fmt(st)} (dm²).`, { unit: "dm²" }); },
  () => { const a = dimv(), b = dimv(), h = dimv(), V = r6(a * b * h); return input(`Tính thể tích hình hộp chữ nhật có chiều dài ${fmt(a)} cm, chiều rộng ${fmt(b)} cm, chiều cao ${fmt(h)} cm.`, V, `V = dài × rộng × cao = ${fmt(a)} × ${fmt(b)} × ${fmt(h)} = ${fmt(V)} (cm³).`, { unit: "cm³" }); },
  () => { const a = Math.random() < 0.3 ? dec(2, 12, 1, 0) : rnd(1, 15); return input(`Tính diện tích xung quanh của hình lập phương có cạnh ${fmt(a)} cm.`, r6(4 * a * a), `Sxq = cạnh × cạnh × 4 = ${fmt(a)} × ${fmt(a)} × 4 = ${fmt(r6(4 * a * a))} (cm²).`, { unit: "cm²" }); },
  () => { const a = Math.random() < 0.3 ? dec(2, 12, 1, 0) : rnd(1, 15); return input(`Một hình lập phương có cạnh ${fmt(a)} dm. Tính diện tích toàn phần của hình đó.`, r6(6 * a * a), `Stp = cạnh × cạnh × 6 = ${fmt(a)} × ${fmt(a)} × 6 = ${fmt(r6(6 * a * a))} (dm²).`, { unit: "dm²" }); },
  () => { const a = Math.random() < 0.3 ? dec(2, 9, 1, 0) : rnd(1, 15); return input(`Tính thể tích hình lập phương có cạnh ${fmt(a)} m.`, r6(a * a * a), `V = cạnh × cạnh × cạnh = ${fmt(a)} × ${fmt(a)} × ${fmt(a)} = ${fmt(r6(a * a * a))} (m³).`, { unit: "m³" }); },
  () => { const a = rnd(3, 15), b = rnd(3, 12), h = rnd(2, 10); return input(`Hình hộp chữ nhật có thể tích ${a * b * h} cm³, chiều dài ${a} cm, chiều rộng ${b} cm. Tính chiều cao.`, h, `Chiều cao = ${a * b * h} : (${a} × ${b}) = ${h} (cm).`, { unit: "cm" }); },
  () => { const e = rnd(2, 12); return input(`Một hình lập phương có thể tích ${e * e * e} cm³. Tính độ dài cạnh của hình lập phương đó.`, e, `${e} × ${e} × ${e} = ${e * e * e} nên cạnh dài ${e} cm.`, { unit: "cm" }); },
  () => { const e = rnd(2, 15); return input(`Hình lập phương có diện tích toàn phần ${6 * e * e} dm². Tính độ dài cạnh của hình đó.`, e, `Một mặt có diện tích ${6 * e * e} : 6 = ${e * e} dm², mà ${e} × ${e} = ${e * e} nên cạnh dài ${e} dm.`, { unit: "dm" }); },
  () => { const a = rnd(3, 15), b = rnd(3, 12), h = rnd(3, 12); return input(`Một bể cá bằng kính không có nắp, dạng hình hộp chữ nhật dài ${a} dm, rộng ${b} dm, cao ${h} dm. Tính diện tích kính cần dùng để làm bể.`, (a + b) * 2 * h + a * b, `Bốn mặt bên: (${a} + ${b}) × 2 × ${h} = ${(a + b) * 2 * h} dm²; thêm mặt đáy ${a * b} dm²; tổng ${(a + b) * 2 * h + a * b} dm².`, { unit: "dm²" }); },
  () => { const a = rnd(3, 12), b = rnd(3, 10), h = rnd(3, 10); return input(`Một bể nước dạng hình hộp chữ nhật có đáy dài ${a} dm, rộng ${b} dm, cao ${h} dm. Bể chứa được nhiều nhất bao nhiêu lít nước? (1 dm³ = 1 lít)`, a * b * h, `V = ${a} × ${b} × ${h} = ${a * b * h} (dm³) = ${a * b * h} lít.`, { unit: "lít" }); },
  () => { const q = pick([["mặt", 6], ["đỉnh", 8], ["cạnh", 12]]); return choice(`Hình lập phương có bao nhiêu ${q[0]}?`, q[1], [4, 6, 8, 10, 12].filter((x) => x !== q[1]).slice(0, 3), `Hình lập phương có 6 mặt, 8 đỉnh và 12 cạnh.`); }
);

// ---------- 12. Số đo thời gian ----------
const timeWrongs = (T, fmtT) => {
  const c = shuffle([T + 10, T - 10, T + 60, T - 60, T + 5, T - 5, T + 40, T - 40, T + 15, T - 15, T + 100]).filter((x) => x > 0 && x !== T);
  return c.slice(0, 3).map(fmtT);
};
const hm = (T) => ts(Math.floor(T / 60), T % 60);
const ms = (T) => tss(Math.floor(T / 60), T % 60);
const genThoiGian = G(
  () => { const a = rnd(10, 400), b = rnd(10, 400), T = a + b, raw = ts(Math.floor(a / 60) + Math.floor(b / 60), a % 60 + b % 60);
    return choice(`Tính: ${hm(a)} + ${hm(b)}`, hm(T), timeWrongs(T, hm), `Cộng giờ với giờ, phút với phút: ${hm(a)} + ${hm(b)} = ${raw}${raw !== hm(T) ? `; đổi 60 phút = 1 giờ được ${hm(T)}` : ""}.`); },
  () => { let a = rnd(60, 500), b = rnd(10, 300); if (a <= b) [a, b] = [b + 20, a]; const T = a - b, borrow = a % 60 < b % 60;
    return choice(`Tính: ${hm(a)} − ${hm(b)}`, hm(T), timeWrongs(T, hm), `Trừ giờ với giờ, phút với phút. ${borrow ? `Phút không đủ trừ nên đổi 1 giờ = 60 phút: ${ts(Math.floor(a / 60) - 1, a % 60 + 60)} − ${hm(b)} = ` : `${hm(a)} − ${hm(b)} = `}${hm(T)}.`); },
  () => { const a = rnd(20, 130), n = rnd(2, 5), T = a * n;
    return choice(`Tính: ${hm(a)} × ${n}`, hm(T), timeWrongs(T, hm), `${hm(a)} × ${n} = ${T} phút = ${hm(T)}.`); },
  () => { const n = rnd(2, 5), q = rnd(15, 120), T = q * n;
    return choice(`Tính: ${hm(T)} : ${n}`, hm(q), timeWrongs(q, hm), `${T >= 60 ? `Đổi ${hm(T)} = ${T} phút; ` : ""}${T} : ${n} = ${q} phút${q >= 60 ? ` = ${hm(q)}` : ""}.`); },
  () => { const a = rnd(2, 9), b = rnd(10, 59), c = rnd(2, 9), d = rnd(10, 59), T = (a + c) * 60 + b + d;
    return input(`${a} giờ ${b} phút + ${c} giờ ${d} phút = ? phút`, T, `Đổi ra phút: ${a * 60 + b} + ${c * 60 + d} = ${T} (phút).`, { unit: "phút" }); },
  () => { const a = rnd(5, 59), b = rnd(5, 59), T = a * 60 + b + rnd(10, 100), s2 = T - a * 60 - b, raw = tss(a + Math.floor(s2 / 60), b + s2 % 60);
    return choice(`Tính: ${ms(a * 60 + b)} + ${ms(s2)}`, ms(T), timeWrongs(T, ms), `Cộng phút với phút, giây với giây: ${ms(a * 60 + b)} + ${ms(s2)} = ${raw}${raw !== ms(T) ? `; đổi 60 giây = 1 phút được ${ms(T)}` : ""}.`); },
  () => { const h = rnd(6, 15), m = rnd(1, 11) * 5, d = rnd(20, 200), T = h * 60 + m + d, end = (T / 60 | 0) + "|" + (T % 60);
    const f2 = (x) => ts(Math.floor(x / 60), x % 60), nm = pick(names);
    return choice(`${nm} bắt đầu làm bài lúc ${f2(h * 60 + m)} và làm trong ${f2(d)}. Hỏi ${nm} nộp bài lúc mấy giờ?`, f2(T), timeWrongs(T, f2), `${f2(h * 60 + m)} + ${f2(d)} = ${f2(T)}.`); },
  () => { const h = rnd(6, 16), m = rnd(0, 11) * 5, d = rnd(20, 240), s = h * 60 + m;
    return input(`Một chuyến tàu khởi hành lúc ${ts(h, m)} và đến ga cuối lúc ${ts(Math.floor((s + d) / 60), (s + d) % 60)}. Chuyến tàu đó đi hết bao nhiêu phút?`, d, `Thời gian đi = giờ đến − giờ khởi hành: ${ts(Math.floor((s + d) / 60), (s + d) % 60)} − ${ts(h, m)} = ${hm(d)}${d >= 60 ? ` = ${d} phút` : ""}.`, { unit: "phút" }); },
  () => { const a = rnd(2, 5), n = rnd(3, 6), b = rnd(0, 5) * 10;
    return input(`Mỗi buổi tập bơi của ${pick(names)} kéo dài ${ts(a, b)}. Hỏi ${n} buổi tập như thế kéo dài bao nhiêu phút?`, (a * 60 + b) * n, `Mỗi buổi ${a * 60 + b} phút; ${n} buổi: ${(a * 60 + b) * n} phút.`, { unit: "phút" }); },
  () => { const T = rnd(5, 40) * 6, n = pick([2, 3, 4, 5, 6]), tot = T * n;
    return input(`Một bộ phim dài ${hm(tot)} được chia đều thành ${n} tập. Mỗi tập dài bao nhiêu phút?`, T, `Đổi ${hm(tot)} = ${tot} phút; ${tot} : ${n} = ${T} (phút).`, { unit: "phút" }); }
);

// ---------- 13. Vận tốc – quãng đường – thời gian ----------
const VEH = [["Một ô tô", 40, 90, 5], ["Một xe máy", 25, 55, 5], ["Một người đi xe đạp", 8, 20, 2], ["Một đoàn tàu", 40, 100, 10]];
const TSET = [1, 1.5, 2, 2.5, 3, 3.5, 4, 5];
const genVanToc = G(
  () => { const [w, lo, hi, st] = pick(VEH), v = rnd(lo / st, hi / st) * st, t = pick(TSET), s = r6(v * t);
    return input(`${w} đi quãng đường ${fmt(s)} km hết ${fmt(t)} giờ. Tính vận tốc của ${w.toLowerCase().replace("một ", "")}.`, v, `v = s : t = ${fmt(s)} : ${fmt(t)} = ${v} (km/giờ).`, { unit: "km/giờ" }); },
  () => { const [w, lo, hi, st] = pick(VEH), v = rnd(lo / st, hi / st) * st, t = pick(TSET);
    return input(`${w} đi với vận tốc ${v} km/giờ trong ${fmt(t)} giờ. Tính quãng đường đi được.`, r6(v * t), `s = v × t = ${v} × ${fmt(t)} = ${fmt(r6(v * t))} (km).`, { unit: "km" }); },
  () => { const [w, lo, hi, st] = pick(VEH), v = rnd(lo / st, hi / st) * st, t = pick(TSET), s = r6(v * t);
    return input(`${w} đi với vận tốc ${v} km/giờ. Quãng đường cần đi là ${fmt(s)} km. Hỏi cần đi trong bao nhiêu giờ?`, t, `t = s : v = ${fmt(s)} : ${v} = ${fmt(t)} (giờ).`, { unit: "giờ" }); },
  () => { const v = rnd(5, 25) * 4, m = pick([15, 30, 45, 90]);
    return input(`Một xe máy đi với vận tốc ${v} km/giờ trong ${m} phút. Quãng đường xe máy đi được là bao nhiêu ki-lô-mét?`, r6(v * m / 60), `${m} phút = ${fmt(m / 60)} giờ; s = ${v} × ${fmt(m / 60)} = ${fmt(r6(v * m / 60))} (km).`, { unit: "km" }); },
  () => { const v = rnd(3, 12), t = pick([10, 12.5, 15, 20, 25, 30, 40]), s = r6(v * t);
    return input(`Một vận động viên chạy ${fmt(s)} m hết ${fmt(t)} giây. Vận tốc của vận động viên là bao nhiêu mét trên giây?`, v, `v = ${fmt(s)} : ${fmt(t)} = ${v} (m/giây).`, { unit: "m/giây" }); },
  () => { const v = rnd(2, 20), t = rnd(2, 12) * 5;
    return input(`Một con chim bay với vận tốc ${v} m/giây. Trong ${t} giây, con chim bay được bao nhiêu mét?`, v * t, `s = ${v} × ${t} = ${v * t} (m).`, { unit: "m" }); },
  () => { const k = rnd(1, 20);
    return input(`Đổi vận tốc: ${18 * k} km/giờ = ? m/giây`, 5 * k, `1 km/giờ = 1000 m : 3600 giây; ${18 * k} × 1000 : 3600 = ${5 * k} (m/giây).`, { unit: "m/giây" }); },
  () => { const k = rnd(1, 20);
    return input(`Đổi vận tốc: ${k} m/giây = ? km/giờ`, r6(k * 3.6), `1 m/giây = 3600 m/giờ = 3,6 km/giờ; ${k} × 3600 : 1000 = ${fmt(k * 3.6)} (km/giờ).`, { unit: "km/giờ" }); },
  () => { const t1 = pick([1, 2, 2.5, 3, 4]), t2 = pick([1.5, 2, 2.5, 3, 5]), v1 = rnd(8, 18) * 5, v2 = rnd(8, 18) * 5, s1 = r6(v1 * t1), s2 = r6(v2 * t2);
    if (v1 === v2) return input(`Xe A đi ${fmt(s1)} km trong ${fmt(t1)} giờ. Tính vận tốc của xe A.`, v1, `${fmt(s1)} : ${fmt(t1)} = ${v1} (km/giờ).`, { unit: "km/giờ" });
    return choice(`Xe A đi ${fmt(s1)} km hết ${fmt(t1)} giờ, xe B đi ${fmt(s2)} km hết ${fmt(t2)} giờ. Xe nào đi nhanh hơn?`, v1 > v2 ? "Xe A" : "Xe B", ["Xe A", "Xe B", "Hai xe nhanh như nhau"].filter((x) => x !== (v1 > v2 ? "Xe A" : "Xe B")), `Vận tốc xe A: ${v1} km/giờ; xe B: ${v2} km/giờ.`); },
  () => { const h = rnd(6, 9), m = rnd(0, 5) * 10, v = rnd(6, 15) * 4, t = pick([1, 1.5, 2, 2.5, 3]), s = r6(v * t), st = h * 60 + m, T = st + t * 60;
    const f2 = (x) => ts(Math.floor(x / 60), x % 60);
    return choice(`Một ô tô khởi hành lúc ${f2(st)}, đi với vận tốc ${v} km/giờ để đến nơi cách đó ${fmt(s)} km. Hỏi ô tô đến nơi lúc mấy giờ?`, f2(T), timeWrongs(T, f2), `Thời gian đi: ${fmt(s)} : ${v} = ${fmt(t)} giờ${t % 1 ? ` = ${f2(t * 60)}` : ""}; đến lúc ${f2(st)} + ${f2(t * 60)} = ${f2(T)}.`); }
);

// ---------- 14. Thống kê và xác suất ----------
const compose100 = (k) => { for (;;) { const a = []; let left = 20; for (let i = 0; i < k - 1; i++) { const x = rnd(1, left - (k - 1 - i)); a.push(x); left -= x; } a.push(left); if (new Set(a).size === k) return a.map((x) => x * 5); } };
const CATS = ["bóng đá", "bơi lội", "cờ vua", "cầu lông", "bóng bàn", "vẽ tranh"];
const DAYS = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu"];
const genThongKe = G(
  () => { const N = pick([200, 300, 400, 500, 600, 800, 1000]), ps = compose100(4), cs = shuffle(CATS).slice(0, 4), i = rnd(0, 3);
    return input(`Biểu đồ hình quạt tròn cho biết môn thể thao yêu thích của ${N} học sinh: ${cs.map((c, j) => `${c} ${ps[j]}%`).join(", ")}. Có bao nhiêu học sinh thích ${cs[i]}?`, N * ps[i] / 100, `${N} × ${ps[i]} : 100 = ${N * ps[i] / 100} (học sinh).`, { unit: "học sinh" }); },
  () => { const ps = compose100(4), cs = shuffle(CATS).slice(0, 4), i = rnd(0, 3);
    return input(`Biểu đồ hình quạt tròn thể hiện sở thích của các bạn: ${cs.map((c, j) => (j === i ? `${c} ?%` : `${c} ${ps[j]}%`)).join(", ")}. Hỏi phần ${cs[i]} chiếm bao nhiêu phần trăm?`, ps[i], `Cả hình tròn là 100%, nên ${cs[i]} chiếm 100% − ${ps.filter((_, j) => j !== i).join("% − ")}% = ${ps[i]}%.`, { unit: "%" }); },
  () => { const ps = compose100(4), cs = shuffle(CATS).slice(0, 4), mx = Math.max(...ps), big = Math.random() < 0.5, tgt = big ? mx : Math.min(...ps), ans = cs[ps.indexOf(tgt)];
    return choice(`Biểu đồ hình quạt tròn: ${cs.map((c, j) => `${c} ${ps[j]}%`).join(", ")}. Môn nào được ${big ? "nhiều" : "ít"} bạn thích nhất?`, ans, wrongsFrom(cs, ans), `So sánh các tỉ số phần trăm: ${big ? "lớn" : "bé"} nhất là ${tgt}%.`); },
  () => { const vals = DAYS.map(() => rnd(5, 30)), t = rnd(0, 3);
    const lst = DAYS.map((d, i) => `${d}: ${vals[i]}`).join("; ");
    if (t === 0) return input(`Số quyển sách thư viện cho mượn trong tuần: ${lst}. Cả tuần cho mượn bao nhiêu quyển?`, vals.reduce((a, b) => a + b, 0), `Cộng các số liệu: ${vals.join(" + ")} = ${vals.reduce((a, b) => a + b, 0)}.`, { unit: "quyển" });
    if (t === 1) return input(`Số quyển sách thư viện cho mượn trong tuần: ${lst}. Ngày nhiều nhất hơn ngày ít nhất bao nhiêu quyển?`, Math.max(...vals) - Math.min(...vals), `${Math.max(...vals)} − ${Math.min(...vals)} = ${Math.max(...vals) - Math.min(...vals)}.`, { unit: "quyển" });
    if (t === 2) { const a = rnd(5, 9) * 5; const v2 = DAYS.map(() => rnd(3, 10) * 2); const m = v2.reduce((x, y) => x + y, 0) / 5;
      return input(`Số bạn đến câu lạc bộ trong 5 ngày: ${v2.join("; ")}. Trung bình mỗi ngày có bao nhiêu bạn đến?`, r6(m), `(${v2.join(" + ")}) : 5 = ${fmt(r6(m))}.`, { unit: "bạn" }); }
    const tot = pick([20, 25, 40, 50, 100]), parts = []; let left = tot; for (let i = 0; i < 3; i++) { const x = rnd(1, Math.floor(left / 2)); parts.push(x); left -= x; } parts.push(left);
    const i = rnd(0, 3);
    return input(`Khảo sát ${tot} bạn về màu yêu thích: ${["đỏ", "xanh", "vàng", "tím"].map((c, j) => `${c} ${parts[j]} bạn`).join(", ")}. Tỉ số phần trăm số bạn thích màu ${["đỏ", "xanh", "vàng", "tím"][i]} so với số bạn được khảo sát là bao nhiêu?`, r6(parts[i] * 100 / tot), `${parts[i]} : ${tot} = ${fmt(r6(parts[i] / tot))} = ${fmt(r6(parts[i] * 100 / tot))}%.`, { unit: "%" }); },
  () => { const N = pick([20, 25, 40, 50, 100, 200]), a = rnd(1, N - 1), ev = pick([["tung đồng xu", "mặt sấp"], ["gieo xúc xắc", "mặt 6 chấm"], ["sút bóng vào khung thành", "bóng vào lưới"], ["quay vòng quay may mắn", "ô trúng thưởng"]]);
    return input(`Bạn Hà ${ev[0]} ${N} lần thì thấy ${ev[1]} xuất hiện ${a} lần. Tỉ số phần trăm của số lần xuất hiện ${ev[1]} so với tổng số lần là bao nhiêu?`, r6(a * 100 / N), `${a} : ${N} = ${fmt(r6(a / N))} = ${fmt(r6(a * 100 / N))}%.`, { unit: "%" }); },
  () => { const tot = pick([20, 25, 40, 50]), r = rnd(1, Math.floor(tot / 2)), b = rnd(1, tot - r - 1), y = tot - r - b;
    return input(`Trong hộp có ${r} bi đỏ, ${b} bi xanh và ${y} bi vàng. Lấy ngẫu nhiên 1 viên bi. Tỉ số phần trăm số bi đỏ so với tổng số bi trong hộp là bao nhiêu?`, r6(r * 100 / tot), `Tổng số bi: ${tot}; ${r} : ${tot} = ${fmt(r6(r * 100 / tot))}%.`, { unit: "%" }); },
  () => { const c = shuffle([rnd(1, 9), rnd(10, 19), rnd(20, 30)]); const cs = ["đỏ", "xanh", "vàng"], mx = Math.max(...c);
    return choice(`Trong hộp có ${c[0]} bi ${cs[0]}, ${c[1]} bi ${cs[1]} và ${c[2]} bi ${cs[2]}. Lấy ngẫu nhiên 1 viên bi, khả năng lấy được bi màu nào là cao nhất?`, cs[c.indexOf(mx)], wrongsFrom(cs, cs[c.indexOf(mx)]), `Màu có nhiều bi nhất (${mx} viên) có khả năng được lấy ra cao nhất.`); },
  () => { const sc = Array.from({ length: 5 }, () => rnd(12, 20) / 2), s = sc.reduce((a, b) => a + b, 0);
    return input(`Điểm 5 bài kiểm tra của ${pick(names)} là: ${sc.map(fmt).join("; ")}. Điểm trung bình của 5 bài là bao nhiêu?`, r6(s / 5), `(${sc.map(fmt).join(" + ")}) : 5 = ${fmt(r6(s))} : 5 = ${fmt(r6(s / 5))}.`); }
);

// ---------- Nâng cao 1. Chuyển động ----------
const genChuyenDong = G(
  () => { const v1 = rnd(25, 65), v2 = rnd(25, 65), t = pick([1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]), S = r6((v1 + v2) * t);
    return input(`Quãng đường AB dài ${fmt(S)} km. Cùng lúc, một ô tô từ A đi về B với vận tốc ${v1} km/giờ và một xe máy từ B đi về A với vận tốc ${v2} km/giờ. Sau mấy giờ hai xe gặp nhau?`, t, `Mỗi giờ hai xe cùng đi được ${v1} + ${v2} = ${v1 + v2} km. Thời gian gặp nhau: ${fmt(S)} : ${v1 + v2} = ${fmt(t)} (giờ).`, { unit: "giờ" }); },
  () => { const v1 = rnd(25, 65), v2 = rnd(25, 65), t = pick([1, 2, 2.5, 3, 4]), S = r6((v1 + v2) * t);
    return input(`Hai thành phố A và B cách nhau ${fmt(S)} km. Cùng lúc, xe thứ nhất đi từ A với vận tốc ${v1} km/giờ, xe thứ hai đi từ B ngược chiều với vận tốc ${v2} km/giờ. Chỗ hai xe gặp nhau cách A bao nhiêu ki-lô-mét?`, r6(v1 * t), `Thời gian gặp nhau: ${fmt(S)} : ${v1 + v2} = ${fmt(t)} giờ. Chỗ gặp cách A: ${v1} × ${fmt(t)} = ${fmt(r6(v1 * t))} (km).`, { unit: "km" }); },
  () => { const v1 = rnd(25, 65), v2 = rnd(25, 65), t = pick([1, 1.5, 2, 2.5, 3, 4]), S = r6((v1 + v2) * t);
    return input(`Hai xe xuất phát cùng lúc từ hai địa điểm cách nhau ${fmt(S)} km và đi ngược chiều để gặp nhau. Sau ${fmt(t)} giờ thì hai xe gặp nhau. Xe thứ nhất đi ${v1} km/giờ. Tính vận tốc xe thứ hai.`, v2, `Tổng vận tốc: ${fmt(S)} : ${fmt(t)} = ${v1 + v2} km/giờ; vận tốc xe thứ hai: ${v1 + v2} − ${v1} = ${v2} (km/giờ).`, { unit: "km/giờ" }); },
  () => { const v1 = rnd(30, 50), df = rnd(5, 25), v2 = v1 + df, t = rnd(1, 8), d = df * t;
    return input(`Xe máy đi với vận tốc ${v1} km/giờ. Phía sau, cách xe máy ${d} km, một ô tô đi cùng chiều với vận tốc ${v2} km/giờ để đuổi theo. Sau mấy giờ ô tô đuổi kịp xe máy?`, t, `Mỗi giờ ô tô gần xe máy thêm ${v2} − ${v1} = ${df} km. Thời gian đuổi kịp: ${d} : ${df} = ${t} (giờ).`, { unit: "giờ" }); },
  () => { let v1, df, dl, t, tries = 0;
    do { v1 = rnd(30, 50); df = pick([5, 10, 15, 20, 25]); dl = rnd(1, 3); t = v1 * dl / df; } while ((!Number.isInteger(t) || t > 8) && tries++ < 500);
    if (!Number.isInteger(t) || t > 8) { v1 = 40; df = 20; dl = 1; t = 2; }
    const H = rnd(6, 9), v2 = v1 + df;
    return input(`Lúc ${H} giờ, một xe máy đi từ A đến B với vận tốc ${v1} km/giờ. Sau ${dl} giờ, một ô tô cũng đi từ A đến B với vận tốc ${v2} km/giờ. Ô tô đuổi kịp xe máy lúc mấy giờ? (Ghi số giờ)`, H + dl + t, `Khi ô tô xuất phát, xe máy đã đi ${v1} × ${dl} = ${v1 * dl} km. Thời gian ô tô đuổi kịp: ${v1 * dl} : ${df} = ${t} giờ. Vậy lúc ${H} + ${dl} + ${t} = ${H + dl + t} giờ.`, { unit: "giờ" }); },
  () => { const vt = rnd(10, 30), vn = rnd(2, Math.min(8, vt - 3));
    return input(`Một ca nô đi xuôi dòng với vận tốc ${vt + vn} km/giờ và đi ngược dòng với vận tốc ${vt - vn} km/giờ. Tính vận tốc của dòng nước.`, vn, `Vận tốc dòng nước = (vận tốc xuôi − vận tốc ngược) : 2 = (${vt + vn} − ${vt - vn}) : 2 = ${vn} (km/giờ).`, { unit: "km/giờ" }); },
  () => { const vt = rnd(10, 30), vn = rnd(2, Math.min(8, vt - 3));
    return input(`Một ca nô đi xuôi dòng với vận tốc ${vt + vn} km/giờ và đi ngược dòng với vận tốc ${vt - vn} km/giờ. Tính vận tốc thực của ca nô (khi nước lặng).`, vt, `Vận tốc thực = (vận tốc xuôi + vận tốc ngược) : 2 = (${vt + vn} + ${vt - vn}) : 2 = ${vt} (km/giờ).`, { unit: "km/giờ" }); },
  () => { const vt = rnd(12, 30), vn = rnd(2, 6), t = pick([1, 1.5, 2, 2.5, 3, 4]), up = Math.random() < 0.5, S = r6((up ? vt - vn : vt + vn) * t);
    return input(`Ca nô có vận tốc thực ${vt} km/giờ, vận tốc dòng nước là ${vn} km/giờ. Ca nô đi ${up ? "ngược" : "xuôi"} dòng quãng sông dài ${fmt(S)} km. Hỏi ca nô đi hết bao nhiêu giờ?`, t, `Vận tốc ${up ? "ngược" : "xuôi"} dòng: ${vt} ${up ? "−" : "+"} ${vn} = ${up ? vt - vn : vt + vn} km/giờ. Thời gian: ${fmt(S)} : ${up ? vt - vn : vt + vn} = ${fmt(t)} (giờ).`, { unit: "giờ" }); },
  () => { const v = rnd(8, 20), t = rnd(15, 40), L = rnd(5, 11) * 10, B = v * t - L;
    return input(`Một đoàn tàu dài ${L} m chạy với vận tốc ${v} m/giây qua một cây cầu dài ${B} m. Từ lúc đầu tàu lên cầu đến lúc đuôi tàu rời cầu mất bao nhiêu giây?`, t, `Tàu đi quãng đường bằng chiều dài tàu cộng chiều dài cầu: ${L} + ${B} = ${L + B} m. Thời gian: ${L + B} : ${v} = ${t} (giây).`, { unit: "giây" }); },
  () => { const V = rnd(30, 60), k = rnd(1, 3), t1 = rnd(1, 4), t2 = rnd(1, 4), v1 = V + t2 * k, v2 = V - t1 * k;
    return input(`Một xe đi ${t1} giờ với vận tốc ${v1} km/giờ, sau đó đi tiếp ${t2} giờ với vận tốc ${v2} km/giờ. Tính vận tốc trung bình của xe trên cả quãng đường.`, V, `Quãng đường: ${v1} × ${t1} + ${v2} × ${t2} = ${v1 * t1 + v2 * t2} km; thời gian: ${t1 + t2} giờ. Vận tốc trung bình: ${v1 * t1 + v2 * t2} : ${t1 + t2} = ${V} (km/giờ).`, { unit: "km/giờ" }); },
  () => { const [v1, v2] = pick([[40, 60], [30, 60], [20, 30], [60, 90], [30, 45], [40, 120], [20, 60], [50, 75]]), a = rnd(0, 1) ? [v1, v2] : [v2, v1], avg = 2 * v1 * v2 / (v1 + v2);
    return input(`Một người đi từ A đến B với vận tốc ${a[0]} km/giờ rồi quay về A với vận tốc ${a[1]} km/giờ (cùng một con đường). Tính vận tốc trung bình trên cả quãng đường đi và về.`, avg, `Giả sử AB dài ${v1 * v2} km: lượt đi mất ${v1 * v2 / a[0]} giờ, lượt về mất ${v1 * v2 / a[1]} giờ; cả đi và về ${2 * v1 * v2} km trong ${v1 * v2 / a[0] + v1 * v2 / a[1]} giờ, nên trung bình ${fmt(avg)} km/giờ.`, { unit: "km/giờ" }); }
);

// ---------- Nâng cao 2. Tỉ số phần trăm ----------
const genPhanTramNC = G(
  () => { const p = rnd(10, 200) * 1000, x = pick([5, 10, 15, 20, 25, 30, 40, 50]), nw = p / 100 * (100 - x);
    return input(`Một chiếc áo giá ${tien(p)}. Cửa hàng giảm giá ${x}%. Sau khi giảm, chiếc áo có giá bao nhiêu đồng?`, nw, `Số tiền được giảm: ${fmt(p)} × ${x} : 100 = ${fmt(p * x / 100)} đồng; giá mới: ${fmt(p)} − ${fmt(p * x / 100)} = ${fmt(nw)} (đồng).`, { unit: "đồng" }); },
  () => { const p = rnd(10, 200) * 1000, x = pick([5, 10, 15, 20, 25, 30, 40, 50]), nw = p / 100 * (100 - x);
    return input(`Một món đồ chơi được giảm giá ${x}% nên bán với giá ${tien(nw)}. Hỏi giá ban đầu của món đồ chơi là bao nhiêu đồng?`, p, `Giá mới bằng ${100 - x}% giá cũ. Giá cũ: ${fmt(nw)} : ${100 - x} × 100 = ${fmt(p)} (đồng).`, { unit: "đồng" }); },
  () => { const a = rnd(5, 100) * 1000, p = rnd(1, 10) * 5, gain = a / 100 * p;
    return input(`Một người mua một món hàng với giá ${tien(a)} rồi bán lại, lãi ${p}% so với giá mua. Hỏi giá bán là bao nhiêu đồng?`, a + gain, `Tiền lãi: ${fmt(a)} × ${p} : 100 = ${fmt(gain)} đồng; giá bán: ${fmt(a)} + ${fmt(gain)} = ${fmt(a + gain)} (đồng).`, { unit: "đồng" }); },
  () => { const a = rnd(1, 20) * 20000, p = rnd(1, 10) * 5, b = a / 100 * (100 + p);
    return input(`Một cửa hàng mua vào một chiếc cặp với giá ${tien(a)} và bán ra với giá ${tien(b)}. Cửa hàng lãi bao nhiêu phần trăm so với giá mua?`, p, `Tiền lãi: ${fmt(b)} − ${fmt(a)} = ${fmt(b - a)} đồng; tỉ số phần trăm: ${fmt(b - a)} : ${fmt(a)} = ${p}%.`, { unit: "%" }); },
  () => { const a = rnd(2, 50) * 5000, p = pick([5, 10, 20, 25]), sell = a / 100 * (100 - p);
    return input(`Bán một món hàng với giá ${tien(sell)} thì lỗ ${p}% so với giá vốn. Tính giá vốn của món hàng đó.`, a, `Giá bán bằng ${100 - p}% giá vốn. Giá vốn: ${fmt(sell)} : ${100 - p} × 100 = ${fmt(a)} (đồng).`, { unit: "đồng" }); },
  () => { const a = pick([10, 20, 30, 40]);
    return input(`Giá một mặt hàng tăng ${a}%, sau đó lại giảm ${a}% so với giá đã tăng. Cuối cùng giá mặt hàng đó giảm bao nhiêu phần trăm so với giá ban đầu?`, a * a / 100, `Giả sử giá ban đầu là 100: sau khi tăng được ${100 + a}; giảm ${a}% còn ${100 + a} × ${100 - a} : 100 = ${(100 + a) * (100 - a) / 100}. Giảm ${100 - (100 + a) * (100 - a) / 100}%.`, { unit: "%" }); },
  () => { const P = rnd(1, 50) * 1000000, r = rnd(4, 9), t = rnd(1, 3);
    return input(`Bác Lan gửi tiết kiệm ${tien(P)} với lãi suất ${r}% một năm (lãi mỗi năm tính theo số tiền gửi ban đầu). Sau ${t} năm, bác nhận được tiền lãi là bao nhiêu đồng?`, P / 100 * r * t, `Lãi một năm: ${fmt(P)} × ${r} : 100 = ${fmt(P / 100 * r)} đồng${t > 1 ? `; ${t} năm: ${fmt(P / 100 * r)} × ${t} = ${fmt(P / 100 * r * t)} đồng` : ""}.`, { unit: "đồng" }); },
  () => { const P = rnd(1, 50) * 1000000, r = rnd(4, 9);
    return input(`Gửi tiết kiệm ${tien(P)} với lãi suất ${r}% một năm. Hết 1 năm, cả tiền gốc lẫn lãi là bao nhiêu đồng?`, P + P / 100 * r, `Tiền lãi: ${fmt(P)} × ${r} : 100 = ${fmt(P / 100 * r)} đồng; gốc và lãi: ${fmt(P)} + ${fmt(P / 100 * r)} = ${fmt(P + P / 100 * r)} (đồng).`, { unit: "đồng" }); },
  () => { const b = rnd(5, 40) * 100, p = pick([4, 5, 8, 10, 12, 15, 20]);
    return input(`Dân số một xã năm ngoái là ${fmt(b)} người, năm nay tăng ${p}%. Dân số của xã năm nay là bao nhiêu người?`, b + b / 100 * p, `Số người tăng thêm: ${fmt(b)} × ${p} : 100 = ${fmt(b / 100 * p)}; dân số năm nay: ${fmt(b + b / 100 * p)} (người).`, { unit: "người" }); },
  () => { const B = rnd(1, 15) * 20, p = pick([40, 45, 50, 60, 65, 70, 75, 80]), A = B * p / 100, w = Math.random() < 0.5;
    return input(`Số táo của An bằng ${p}% số táo của Bình. Hai bạn có tất cả ${A + B} quả táo. Hỏi ${w ? "Bình" : "An"} có bao nhiêu quả táo?`, w ? B : A, `Tổng của hai bạn bằng ${100 + p}% số táo của Bình. Số táo của Bình: ${A + B} : ${100 + p} × 100 = ${B}; của An: ${A}.`, { unit: "quả" }); },
  () => { const m = rnd(1, 10), p = pick([55, 60, 65, 70, 75, 80]), N = 20 * m, d = N * (2 * p - 100) / 100;
    return input(`Trong một câu lạc bộ, số bạn nam chiếm ${p}% tổng số bạn. Biết số bạn nam nhiều hơn số bạn nữ ${d} bạn. Hỏi câu lạc bộ có tất cả bao nhiêu bạn?`, N, `Nam hơn nữ ${p}% − ${100 - p}% = ${2 * p - 100}% tổng số. Tổng số bạn: ${d} : ${2 * p - 100} × 100 = ${N}.`, { unit: "bạn" }); },
  () => { const A = rnd(2, 12) * 100, p = pick([10, 20, 25, 40]), t = rnd(0, 1);
    return input(`Một thùng chứa ${fmt(A)} lít dầu. ${t ? `Người ta dùng ${p}% số dầu trong buổi sáng, buổi chiều dùng thêm ${p}% số dầu ban đầu.` : `Buổi sáng người ta dùng ${p}% số dầu.`} Số lít dầu còn lại trong thùng là bao nhiêu?`, A - A / 100 * p * (t + 1), `Đã dùng ${(t + 1) * p}% số dầu; còn lại ${100 - (t + 1) * p}%: ${fmt(A)} × ${100 - (t + 1) * p} : 100 = ${fmt(A - A / 100 * p * (t + 1))} (lít).`, { unit: "lít" }); }
);

// ---------- Nâng cao 3. Diện tích hình ghép, thể tích ----------
const genHinhGhep = G(
  () => { const r = rnd(2, 10), a = rnd(5, 20), S = r6(a * 2 * r + PI * r * r / 2);
    return input(`Một sân chơi gồm một hình chữ nhật dài ${a} m, rộng ${2 * r} m và một nửa hình tròn ghép vào một chiều rộng (đường kính nửa hình tròn là ${2 * r} m). Tính diện tích sân chơi (π = 3,14).`, S, `Hình chữ nhật: ${a} × ${2 * r} = ${a * 2 * r} m²; nửa hình tròn: ${r} × ${r} × 3,14 : 2 = ${fmt(r6(PI * r * r / 2))} m²; tổng ${fmt(S)} (m²).`, { unit: "m²" }); },
  () => { const r = rnd(1, 12), S = r6(4 * r * r - PI * r * r);
    return input(`Một tấm bìa hình vuông cạnh ${2 * r} cm. Người ta cắt đi một hình tròn lớn nhất có thể (đường kính bằng cạnh hình vuông). Tính diện tích phần bìa còn lại (π = 3,14).`, S, `Diện tích hình vuông: ${4 * r * r} cm²; hình tròn bán kính ${r} cm: ${fmt(r6(PI * r * r))} cm²; còn lại: ${fmt(S)} (cm²).`, { unit: "cm²" }); },
  () => { const r = rnd(2, 15), w = rnd(1, 5), R = r + w, S = r6(PI * (R * R - r * r));
    return input(`Một cái ao hình tròn có bán kính ${r} m. Xung quanh ao người ta làm một con đường rộng ${w} m (đường bao quanh ao). Tính diện tích con đường (π = 3,14).`, S, `Bán kính hình tròn lớn: ${r} + ${w} = ${R} m. Diện tích đường: (${R} × ${R} − ${r} × ${r}) × 3,14 = ${fmt(r6(R * R - r * r))} × 3,14 = ${fmt(S)} (m²).`, { unit: "m²" }); },
  () => { const a = rnd(4, 20), b = rnd(3, 15), h = rnd(1, 8) * 2;
    return input(`Một mảnh đất gồm hình chữ nhật dài ${a} m, rộng ${b} m và một hình tam giác ghép phía trên cạnh dài, có đáy là cạnh dài ${a} m, chiều cao ${h} m. Tính diện tích cả mảnh đất.`, a * b + a * h / 2, `Hình chữ nhật: ${a * b} m²; tam giác: ${a} × ${h} : 2 = ${a * h / 2} m²; tổng ${a * b + a * h / 2} (m²).`, { unit: "m²" }); },
  () => { const A = rnd(10, 25), B = rnd(8, 20), c = rnd(2, A - 4), d = rnd(2, B - 3);
    return input(`Một mảnh vườn hình chữ nhật dài ${A} m, rộng ${B} m. Ở một góc vườn, người ta cắt đi một hình chữ nhật nhỏ dài ${c} m, rộng ${d} m để làm lối đi. Tính diện tích phần vườn còn lại.`, A * B - c * d, `${A} × ${B} − ${c} × ${d} = ${A * B} − ${c * d} = ${A * B - c * d} (m²).`, { unit: "m²" }); },
  () => { const a = rnd(10, 30), b = rnd(8, 20), r = rnd(1, Math.floor(Math.min(a, b) / 2) - 1), S = r6(a * b - PI * r * r);
    return input(`Một mảnh vườn hình chữ nhật dài ${a} m, rộng ${b} m, ở giữa có một cái ao hình tròn bán kính ${r} m. Tính diện tích phần đất còn lại (π = 3,14).`, S, `Diện tích vườn: ${a * b} m²; diện tích ao: ${r} × ${r} × 3,14 = ${fmt(r6(PI * r * r))} m²; còn lại: ${fmt(S)} (m²).`, { unit: "m²" }); },
  () => { const a = rnd(2, 8), b = a + rnd(2, 8), h = rnd(2, 6) * 2, c = rnd(3, 10);
    return input(`Một hình ghép gồm hình thang có đáy bé ${a} cm, đáy lớn ${b} cm, chiều cao ${h} cm và một hình chữ nhật dài ${b} cm, rộng ${c} cm ghép vào cạnh đáy lớn. Tính diện tích hình ghép.`, (a + b) * h / 2 + b * c, `Hình thang: (${a} + ${b}) × ${h} : 2 = ${(a + b) * h / 2} cm²; hình chữ nhật: ${b} × ${c} = ${b * c} cm²; tổng ${(a + b) * h / 2 + b * c} (cm²).`, { unit: "cm²" }); },
  () => { const a = dec(1, 5, 1, 0), b = dec(1, 4, 1, 0), h = dec(1, 3, 1, 0), V = r6(a * b * h), L = r6(V * 1000);
    return input(`Một bể nước hình hộp chữ nhật bên trong dài ${fmt(a)} m, rộng ${fmt(b)} m, cao ${fmt(h)} m. Bể chứa được nhiều nhất bao nhiêu lít nước? (1 m³ = 1000 lít)`, L, `Thể tích bể: ${fmt(a)} × ${fmt(b)} × ${fmt(h)} = ${fmt(V)} m³ = ${fmt(L)} lít.`, { unit: "lít" }); },
  () => { const a = rnd(5, 20), b = rnd(4, 15), h = rnd(2, 12), V = a * b * h;
    return input(`Một bể cá có đáy dài ${a} dm, rộng ${b} dm. Người ta đổ vào bể ${V} lít nước thì nước trong bể cao bao nhiêu đề-xi-mét? (1 lít = 1 dm³)`, h, `Diện tích đáy: ${a} × ${b} = ${a * b} dm²; chiều cao mực nước: ${V} : ${a * b} = ${h} (dm).`, { unit: "dm" }); },
  () => { const a = rnd(10, 30), b = rnd(8, 25), h = pick([0.5, 1, 1.5, 2, 2.5, 3]), V = r6(a * b * h);
    return input(`Một bể nước có đáy dài ${a} cm, rộng ${b} cm đang chứa nước. Thả vào bể một hòn đá làm mực nước dâng thêm ${fmt(h)} cm. Tính thể tích hòn đá.`, V, `Thể tích hòn đá bằng thể tích phần nước dâng lên: ${a} × ${b} × ${fmt(h)} = ${fmt(V)} (cm³).`, { unit: "cm³" }); },
  () => { const e = rnd(2, 3), q = pick(["thể tích", "diện tích toàn phần", "diện tích xung quanh"]);
    const ans = q === "thể tích" ? e * e * e : e * e;
    return input(`Một hình lập phương có cạnh tăng lên ${e} lần thì ${q} của nó tăng lên bao nhiêu lần?`, ans, q === "thể tích" ? `Thể tích = cạnh × cạnh × cạnh nên tăng ${e} × ${e} × ${e} = ${ans} lần.` : `Mỗi mặt có diện tích cạnh × cạnh nên tăng ${e} × ${e} = ${ans} lần.`, { unit: "lần" }); },
  () => { const a = rnd(3, 6) * 2, b = rnd(2, 5) * 2, c = rnd(2, 5) * 2, k = pick([2]); const n = (a / k) * (b / k) * (c / k);
    return input(`Một cái hộp hình hộp chữ nhật bên trong dài ${a} cm, rộng ${b} cm, cao ${c} cm. Hỏi xếp được nhiều nhất bao nhiêu khối lập phương cạnh ${k} cm vào đầy hộp?`, n, `Theo chiều dài xếp được ${a / k}, chiều rộng ${b / k}, chiều cao ${c / k} khối: ${a / k} × ${b / k} × ${c / k} = ${n} (khối).`, { unit: "khối" }); },
  () => { const a = pick([5, 10, 15, 20]), b = pick([4, 5, 8, 10]), h = pick([5, 6, 10, 12]), V = a * b * h, rate = pick([5, 10, 20, 25, 50].filter((x) => V % x === 0));
    return input(`Một bể nước hình hộp chữ nhật đang cạn, có đáy dài ${a} dm, rộng ${b} dm, cao ${h} dm. Vòi nước chảy mỗi phút được ${rate} lít (1 lít = 1 dm³). Hỏi sau bao nhiêu phút thì bể đầy nước?`, V / rate, `Thể tích bể: ${a} × ${b} × ${h} = ${V} dm³ = ${V} lít. Thời gian: ${V} : ${rate} = ${V / rate} (phút).`, { unit: "phút" }); }
);

// ---------- Nâng cao 4. Tính nhanh và tìm x ----------
const PQ = [[2.5, 4], [0.25, 4], [1.25, 8], [0.5, 2], [0.125, 8], [5, 2], [0.4, 2.5], [12.5, 8], [0.2, 5], [0.05, 20]];
const genTinhNhanhTimX = G(
  () => { const [p, q] = pick(PQ), a = dec(1, 99, rnd(1, 2), 0), pq = r6(p * q), ans = r6(a * pq);
    return input(`Tính nhanh: ${shuffle([a, p, q]).map(fmt).join(" × ")}`, ans, `Nhóm ${fmt(p)} × ${fmt(q)} = ${fmt(pq)}; rồi nhân với ${fmt(a)} được ${fmt(ans)}.`); },
  () => { const x = dec(1, 9.9, rnd(1, 2), 0), a = dec(1.1, 9.9, 1, 0), b = r6(10 - a), ans = r6(x * 10);
    return input(`Tính nhanh: ${fmt(x)} × ${fmt(a)} + ${fmt(x)} × ${fmt(b)}`, ans, `${fmt(x)} × (${fmt(a)} + ${fmt(b)}) = ${fmt(x)} × 10 = ${fmt(ans)}.`); },
  () => { const x = dec(1, 9.9, rnd(1, 2), 0), d = dec(1.1, 9.9, 1, 0), c = r6(d + 10), ans = r6(x * 10);
    return input(`Tính nhanh: ${fmt(x)} × ${fmt(c)} − ${fmt(x)} × ${fmt(d)}`, ans, `${fmt(x)} × (${fmt(c)} − ${fmt(d)}) = ${fmt(x)} × 10 = ${fmt(ans)}.`); },
  () => { const x = dec(1, 9.9, rnd(1, 2), 0), k = pick([99, 101, 999]), up = k !== 101;
    return input(`Tính nhanh: ${fmt(x)} × ${k} ${up ? "+" : "−"} ${fmt(x)}`, r6(x * (up ? k + 1 : k - 1)), `${fmt(x)} × ${k} ${up ? "+" : "−"} ${fmt(x)} × 1 = ${fmt(x)} × ${up ? k + 1 : k - 1} = ${fmt(r6(x * (up ? k + 1 : k - 1)))}.`); },
  () => { const a = dec(1.1, 8.9, 1, 0), b = dec(1.1, 8.9, 1, 0), c = dec(0.1, 9.9, 1, 0), l = [a, b, r6(10 - a), r6(10 - b), c];
    return input(`Tính nhanh: ${shuffle(l).map(fmt).join(" + ")}`, r6(20 + c), `Ghép các cặp có tổng bằng 10: ${fmt(a)} + ${fmt(r6(10 - a))} = 10 và ${fmt(b)} + ${fmt(r6(10 - b))} = 10; cộng với ${fmt(c)} được ${fmt(r6(20 + c))}.`); },
  () => { const x = dec(1, 99, 2, 0), s = dec(1, 9, 1, 0);
    return input(`Tính nhanh: ${fmt(x)} + ${fmt(s)} − ${fmt(x)}`, s, `Cộng ${fmt(x)} rồi trừ ${fmt(x)} thì còn lại ${fmt(s)}.`); },
  () => { const x = dec(1, 30, rnd(1, 2)), a = dec(1, 50, rnd(1, 2)), b = r6(x + a);
    return input(`Tìm x:  x + ${fmt(a)} = ${fmt(b)}`, x, `x = ${fmt(b)} − ${fmt(a)} = ${fmt(x)}.`); },
  () => { const x = dec(1, 30, rnd(1, 2)), a = dec(1, 50, rnd(1, 2)), b = r6(x + a);
    return input(`Tìm x:  ${fmt(b)} − x = ${fmt(a)}`, x, `x = ${fmt(b)} − ${fmt(a)} = ${fmt(x)}.`); },
  () => { const x = dec(1, 40, rnd(1, 2)), a = rnd(2, 9), b = r6(x * a);
    return input(`Tìm x:  x × ${a} = ${fmt(b)}`, x, `x = ${fmt(b)} : ${a} = ${fmt(x)}.`); },
  () => { const x = dec(1, 30, 1, 0), a = rnd(11, 99) / 10, b = r6(x * a);
    return input(`Tìm x:  ${fmt(a)} × x = ${fmt(b)}`, x, `x = ${fmt(b)} : ${fmt(a)} = ${fmt(x)}.`); },
  () => { const b = dec(1, 30, 1, 0), a = rnd(2, 9), x = r6(a * b);
    return input(`Tìm x:  x : ${a} = ${fmt(b)}`, x, `x = ${fmt(b)} × ${a} = ${fmt(x)}.`); },
  () => { const x = dec(1, 9, 1, 0), b = rnd(2, 12), a = r6(x * b);
    return input(`Tìm x:  ${fmt(a)} : x = ${b}`, x, `x = ${fmt(a)} : ${b} = ${fmt(x)}.`); },
  () => { const x = dec(1, 20, 1, 0), a = rnd(2, 9), c = dec(1, 20, 1), d = r6(x * a + c);
    return input(`Tìm x:  x × ${a} + ${fmt(c)} = ${fmt(d)}`, x, `x × ${a} = ${fmt(d)} − ${fmt(c)} = ${fmt(r6(x * a))}; x = ${fmt(r6(x * a))} : ${a} = ${fmt(x)}.`); },
  () => { const x = dec(1, 20, 1, 0), a = dec(1, 9, 1, 0), b = rnd(2, 6), c = r6((x + a) * b);
    return input(`Tìm x:  (x + ${fmt(a)}) × ${b} = ${fmt(c)}`, x, `x + ${fmt(a)} = ${fmt(c)} : ${b} = ${fmt(r6(x + a))}; x = ${fmt(r6(x + a))} − ${fmt(a)} = ${fmt(x)}.`); },
  () => { const x = dec(1, 9, 1, 0), b = rnd(2, 6), c = dec(1, 9, 1), a = r6(x * b + c);
    return input(`Tìm x:  ${fmt(a)} − x × ${b} = ${fmt(c)}`, x, `x × ${b} = ${fmt(a)} − ${fmt(c)} = ${fmt(r6(x * b))}; x = ${fmt(r6(x * b))} : ${b} = ${fmt(x)}.`); },
  () => { const [a, b] = pf(), [c, d] = pf(), l = lcm(b, d), n = a * (l / b) + c * (l / d);
    return input(`Tìm x:  x + ${f(c, d)} = ${f(n, l)}\n(x viết dưới dạng phân số tối giản hoặc số tự nhiên.)`, fr(a * (l / b), l), `x = ${f(n, l)} − ${f(c, d)} = ${eq(a * (l / b), l)}.`); },
  () => { const [a, b] = pf(), [c, d] = pf(), l = lcm(b, d), n = a * (l / b) + c * (l / d);
    return input(`Tìm x:  ${f(n, l)} − x = ${f(c, d)}\n(x viết dưới dạng phân số tối giản hoặc số tự nhiên.)`, fr(a * (l / b), l), `x = ${f(n, l)} − ${f(c, d)} = ${eq(a * (l / b), l)}.`); },
  () => { const [a, b] = pf(), [c, d] = pf();
    return input(`Tìm x:  x × ${f(c, d)} = ${f(a * c, b * d)}\n(x viết dưới dạng phân số tối giản hoặc số tự nhiên.)`, fr(a, b), `x = ${f(a * c, b * d)} : ${f(c, d)} = ${f(a * c * d, b * d * c)} = ${fr(a, b)}.`); },
  () => { const [a, b] = pf(), [c, d] = pf();
    return input(`Tìm x:  x : ${f(c, d)} = ${f(a, b)}\n(x viết dưới dạng phân số tối giản hoặc số tự nhiên.)`, fr(a * c, b * d), `x = ${f(a, b)} × ${f(c, d)} = ${eq(a * c, b * d)}.`); }
);

// ---------- Nâng cao 5. Năng suất, làm chung ----------
const sumF = (a, b, op) => { const l = lcm(a, b), x = l / a, y = l / b, n = op === "+" ? x + y : x - y, head = `${f(1, a)} ${op} ${f(1, b)}`;
  return x === 1 && y === 1 ? `${head} = ${eq(n, l)}` : `${head} = ${f(x, l)} ${op} ${f(y, l)} = ${eq(n, l)}`; };
const genNangSuat = G(
  () => { const m = rnd(1, 3), n = rnd(1, 3), k = rnd(1, 2), a = k * m * (m + n), b = k * n * (m + n), t = k * m * n, [x, y] = two();
    return input(`${x} làm một mình xong một công việc trong ${a} giờ, ${y} làm một mình xong công việc đó trong ${b} giờ. Nếu hai bạn cùng làm thì sau mấy giờ xong công việc?`, t, `Mỗi giờ ${x} làm được ${f(1, a)}, ${y} làm được ${f(1, b)} công việc; cả hai làm được ${sumF(a, b, "+")} công việc mỗi giờ. Thời gian: ${t} giờ.`, { unit: "giờ" }); },
  () => { const m = rnd(1, 3), n = rnd(1, 3), k = rnd(1, 2), a = k * m * (m + n), b = k * n * (m + n), t = k * m * n;
    return input(`Vòi thứ nhất chảy một mình đầy bể trong ${a} giờ, vòi thứ hai chảy một mình đầy bể trong ${b} giờ. Nếu mở cả hai vòi cùng lúc thì sau bao nhiêu giờ bể đầy?`, t, `Một giờ vòi thứ nhất chảy ${f(1, a)} bể, vòi thứ hai chảy ${f(1, b)} bể. Cả hai: ${sumF(a, b, "+")} bể. Thời gian đầy bể: ${t} giờ.`, { unit: "giờ" }); },
  () => { const m = rnd(1, 3), n = rnd(m + 1, 4), k = rnd(2, 3), a = k * m * (n - m), b = k * n * (n - m), t = k * m * n;
    return input(`Một bể có hai vòi: vòi chảy vào làm đầy bể không nước trong ${a} giờ, vòi xả làm cạn bể đầy nước trong ${b} giờ. Bể đang cạn, nếu mở cả hai vòi cùng lúc thì sau mấy giờ bể đầy?`, t, `Mỗi giờ vòi chảy vào ${f(1, a)} bể, vòi xả ${f(1, b)} bể. Mỗi giờ bể đầy thêm ${sumF(a, b, "−")} bể, nên cần ${t} giờ.`, { unit: "giờ" }); },
  () => { let n1, d1, n2, W; do { n1 = pick([4, 5, 6, 8, 10, 12, 15]); d1 = rnd(4, 20); W = n1 * d1; n2 = n1 + pick([-2, 2, 3, 4, 5, 6]); } while (n2 < 2 || W % n2 !== 0);
    return input(`${n1} công nhân làm xong một đoạn đường trong ${d1} ngày. Hỏi nếu có ${n2} công nhân (năng suất mỗi người như nhau) thì làm xong đoạn đường đó trong bao nhiêu ngày?`, W / n2, `Tổng số công: ${n1} × ${d1} = ${W}. ${n2} công nhân làm xong trong ${W} : ${n2} = ${W / n2} (ngày).`, { unit: "ngày" }); },
  () => { const p = rnd(4, 40) * 2, t = pick([1.5, 2, 2.5, 3, 3.5, 4, 5, 6]), N = r6(p * t);
    return input(`Một máy làm được ${p} sản phẩm mỗi giờ. Hỏi máy đó làm xong ${fmt(N)} sản phẩm trong bao nhiêu giờ?`, t, `${fmt(N)} : ${p} = ${fmt(t)} (giờ).`, { unit: "giờ" }); },
  () => { const [a, b] = pick([[1, 3], [2, 5], [3, 4], [2, 3], [1, 4], [3, 5], [1, 5]]), k = rnd(1, 6), d = a * k, T = b * k, ask = rnd(0, 1);
    return input(`Một người làm ${f(a, b)} công việc trong ${d} ngày. Nếu giữ nguyên năng suất, ${ask ? `người đó cần làm thêm bao nhiêu ngày nữa để xong công việc?` : `người đó làm xong cả công việc trong bao nhiêu ngày?`}`, ask ? T - d : T, `${d} ngày làm được ${f(a, b)} công việc${d > 1 ? ` nên 1 ngày làm được ${f(1, T)} công việc` : ""}. Cả công việc: ${T} ngày${ask ? `; còn lại ${T} − ${d} = ${T - d} ngày` : ""}.`, { unit: "ngày" }); },
  () => { let a, b, c; do { a = pick([6, 10, 12, 15, 20, 30]); b = pick([6, 10, 12, 15, 20, 30]); c = rnd(1, 5); } while (c * (a + b) >= a * b);
    return input(`Làm một mình, Hoa xong việc trong ${a} ngày, Lan xong việc trong ${b} ngày. Nếu hai bạn cùng làm ${c} ngày thì được bao nhiêu phần công việc? (viết phân số tối giản)`, fr(c * (a + b), a * b), `Mỗi ngày làm được ${sumF(a, b, "+")}${c > 1 ? `; ${c} ngày: ${c} × ${fr(a + b, a * b)} = ${fr(c * (a + b), a * b)}` : ""} công việc.`); },
  () => { const a = pick([5, 6, 10, 12, 15, 20, 30]), n = rnd(1, 5), N = n * 60 / a;
    return input(`Một thợ làm xong 1 sản phẩm hết ${a} phút. Hỏi trong ${n} giờ làm liên tục, người thợ đó làm được bao nhiêu sản phẩm?`, N, `${n} giờ = ${n * 60} phút; ${n * 60} : ${a} = ${N} (sản phẩm).`, { unit: "sản phẩm" }); }
);

// ---------- Nâng cao 6. Dãy số, trung bình cộng, chữ số ----------
const genDayTrungBinh = G(
  () => { const s = dec(0, 20, 1, 0), d = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.25, 0.75, 1.5]), t = [0, 1, 2, 3].map((i) => r6(s + i * d));
    return input(`Tìm số hạng tiếp theo của dãy: ${t.map(fmt).join("; ")}; ?`, r6(s + 4 * d), `Mỗi số hạng hơn số hạng liền trước ${fmt(d)}. Số tiếp theo: ${fmt(t[3])} + ${fmt(d)} = ${fmt(r6(s + 4 * d))}.`); },
  () => { const s = pick([0.1, 0.2, 0.25, 0.3, 0.5, 0.6, 1.5, 0.4]), k = pick([2, 3]), t = [0, 1, 2, 3].map((i) => r6(s * Math.pow(k, i)));
    return input(`Tìm số hạng tiếp theo của dãy: ${t.map(fmt).join("; ")}; ?`, r6(s * Math.pow(k, 4)), `Mỗi số hạng gấp số hạng liền trước ${k} lần: ${fmt(t[3])} × ${k} = ${fmt(r6(s * Math.pow(k, 4)))}.`); },
  () => { const s = dec(1, 20, 1, 0), t = [4, 3, 2, 1].map((i) => r6(s * Math.pow(2, i)));
    return input(`Tìm số hạng tiếp theo của dãy: ${t.map(fmt).join("; ")}; ?`, s, `Mỗi số hạng bằng một nửa số hạng liền trước: ${fmt(t[3])} : 2 = ${fmt(s)}.`); },
  () => { const s = rnd(1, 4), t = [0, 1, 2, 3].map((i) => f(1, (s + i) * (s + i + 1)));
    return input(`Tìm số hạng tiếp theo của dãy phân số: ${t.join("; ")}; ?\n(Gợi ý: mẫu số là tích hai số tự nhiên liên tiếp.)`, f(1, (s + 4) * (s + 5)), `Mẫu số lần lượt là ${[0, 1, 2, 3, 4].map((i) => `${s + i} × ${s + i + 1}`).join("; ")}. Số tiếp theo là ${f(1, (s + 4) * (s + 5))}.`); },
  () => { let a, b, dn, dd; do { a = rnd(1, 5); dn = rnd(1, 2); b = rnd(a + 1, 9); dd = rnd(1, 3) + dn; } while (gcd(a + 4 * dn, b + 4 * dd) !== 1);
    const t = [0, 1, 2, 3].map((i) => f(a + i * dn, b + i * dd));
    return input(`Tìm số hạng tiếp theo của dãy phân số: ${t.join("; ")}; ?\n(Tử số và mẫu số của các số hạng cùng theo một quy luật.)`, f(a + 4 * dn, b + 4 * dd), `Tử số tăng ${dn} đơn vị, mẫu số tăng ${dd} đơn vị mỗi lần. Số tiếp theo: ${f(a + 4 * dn, b + 4 * dd)}.`); },
  () => { const s = pick([0.5, 1, 1.5, 2.5, 3]), d = pick([0.5, 1, 1.5, 2]), n = rnd(5, 12), last = r6(s + (n - 1) * d), S = r6(n * (s + last) / 2);
    return input(`Tính tổng: ${fmt(s)} + ${fmt(r6(s + d))} + ${fmt(r6(s + 2 * d))} + ... + ${fmt(last)} (dãy có ${n} số hạng, mỗi số hơn số liền trước ${fmt(d)}).`, S, `Tổng = (số đầu + số cuối) × số số hạng : 2 = (${fmt(s)} + ${fmt(last)}) × ${n} : 2 = ${fmt(S)}.`); },
  () => { const n = rnd(10, 60);
    return input(`Tính tổng: 1 + 2 + 3 + ... + ${n}`, n * (n + 1) / 2, `Tổng = (1 + ${n}) × ${n} : 2 = ${n * (n + 1) / 2}.`); },
  () => { const n = pick([3, 4, 5]), avg = rnd(50, 300) / 10, tot = r6(avg * n); let vs, left;
    do { vs = []; for (let i = 0; i < n - 1; i++) vs.push(rnd(Math.round(avg * 5), Math.round(avg * 14)) / 10); left = r6(tot - vs.reduce((p, q) => p + q, 0)); } while (left < 0.5);
    return input(`Trung bình cộng của ${n} số là ${fmt(avg)}. Biết ${n - 1} số trong đó là ${vs.map(fmt).join("; ")}. Tìm số còn lại.`, left, `Tổng ${n} số: ${fmt(avg)} × ${n} = ${fmt(tot)}; số còn lại: ${fmt(tot)} − (${vs.map(fmt).join(" + ")}) = ${fmt(left)}.`); },
  () => { let a, b, x; do { a = rnd(4, 20); b = a + rnd(1, 6); x = 4 * b - 3 * a; } while (x <= 0);
    return input(`Trung bình cộng của ba số là ${a}. Khi thêm một số nữa thì trung bình cộng của bốn số là ${b}. Tìm số được thêm vào.`, x, `Tổng bốn số: ${b} × 4 = ${4 * b}; tổng ba số: ${a} × 3 = ${3 * a}; số thêm vào: ${4 * b} − ${3 * a} = ${x}.`); },
  () => { const big = rnd(20, 200) / 10, sm = rnd(5, Math.round(big * 10) - 1) / 10, S = r6(big + sm), D = r6(big - sm), ask = rnd(0, 1);
    return input(`Tổng của hai số là ${fmt(S)}, hiệu của hai số là ${fmt(D)}. Tìm số ${ask ? "lớn" : "bé"}.`, ask ? big : sm, `Số lớn = (tổng + hiệu) : 2 = ${fmt(big)}; số bé = (tổng − hiệu) : 2 = ${fmt(sm)}.`); },
  () => { const a = rnd(2, 9), x = rnd(1, 7), y = rnd(x + 2, 9);
    return input(`Có bao nhiêu số thập phân có một chữ số ở phần thập phân, lớn hơn ${a},${x} và nhỏ hơn ${a},${y}?`, y - x - 1, `Các số có dạng ${a},? với chữ số sau dấu phẩy lớn hơn ${x} và nhỏ hơn ${y}: ${y - x - 1} số.`); },
  () => { const d = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), up = rnd(0, 1), s = [...d].sort((p, q) => (up ? q - p : p - q)), onePart = rnd(0, 1);
    const num = onePart ? `${s[0]}${s[1]},${s[2]}` : `${s[0]},${s[1]}${s[2]}`;
    return input(`Dùng cả ba chữ số ${d.join(", ")} (mỗi chữ số dùng một lần) và dấu phẩy để viết số thập phân ${onePart ? "có một chữ số ở phần thập phân" : "có hai chữ số ở phần thập phân"} ${up ? "lớn" : "bé"} nhất. Số đó là số nào?`, num, `Chữ số ${up ? "lớn" : "bé"} nhất đứng ở hàng cao nhất: ${num}.`); },
  () => { const L = rnd(2, 3), pat = Array.from({ length: L }, () => rnd(1, 9)).join(""), n = rnd(10, 60);
    return input(`Cho số thập phân 0,${pat}${pat}${pat}... (nhóm chữ số "${pat}" lặp lại mãi). Chữ số thứ ${n} sau dấu phẩy là chữ số nào?`, pat[(n - 1) % L], `Mỗi nhóm có ${L} chữ số. ${n} : ${L} dư ${n % L}; chữ số thứ ${n} là chữ số ${(n - 1) % L + 1} của nhóm, tức là ${pat[(n - 1) % L]}.`); }
);

MATH.grades[5] = { topics: [
  { id: "on-phan-so", name: "Ôn tập phân số", icon: "🍕", adv: false, desc: "Cộng, trừ, nhân, chia, rút gọn phân số và hỗn số", gen: genPhanSo },
  { id: "so-thap-phan", name: "Số thập phân", icon: "🔢", adv: false, desc: "Đọc, viết, cấu tạo, so sánh và làm tròn số thập phân", gen: genSoThapPhan },
  { id: "cong-tru-thap-phan", name: "Cộng, trừ số thập phân", icon: "➕", adv: false, desc: "Cộng, trừ số thập phân và bài toán có lời văn", gen: genCongTru },
  { id: "nhan-thap-phan", name: "Nhân số thập phân", icon: "✖️", adv: false, desc: "Nhân nhẩm với 10; 100; 1000 và nhân với số thập phân", gen: genNhan },
  { id: "chia-thap-phan", name: "Chia số thập phân", icon: "➗", adv: false, desc: "Chia số thập phân cho số tự nhiên, cho số thập phân", gen: genChia },
  { id: "doi-don-vi-do", name: "Đổi đơn vị đo", icon: "📏", adv: false, desc: "Độ dài, khối lượng, diện tích, thể tích, thời gian", gen: genDoiDonVi },
  { id: "ti-so-phan-tram", name: "Tỉ số phần trăm", icon: "💯", adv: false, desc: "Tìm tỉ số phần trăm, tìm giá trị phần trăm của một số", gen: genPhanTram },
  { id: "bai-toan-ti-le", name: "Bài toán tỉ lệ", icon: "⚖️", adv: false, desc: "Rút về đơn vị, tỉ lệ thuận, tỉ lệ nghịch, tỉ lệ bản đồ", gen: genTiLe },
  { id: "tam-giac-hinh-thang", name: "Hình tam giác, hình thang", icon: "📐", adv: false, desc: "Tính diện tích hình tam giác và hình thang", gen: genTamGiacThang },
  { id: "hinh-tron", name: "Hình tròn", icon: "⭕", adv: false, desc: "Chu vi và diện tích hình tròn (π = 3,14)", gen: genHinhTron },
  { id: "hinh-hop-lap-phuong", name: "Hình hộp chữ nhật, hình lập phương", icon: "📦", adv: false, desc: "Diện tích xung quanh, toàn phần và thể tích", gen: genHinhHop },
  { id: "so-do-thoi-gian", name: "Số đo thời gian", icon: "⏰", adv: false, desc: "Cộng, trừ, nhân, chia số đo thời gian", gen: genThoiGian },
  { id: "van-toc", name: "Vận tốc, quãng đường, thời gian", icon: "🚗", adv: false, desc: "Tính vận tốc, quãng đường và thời gian chuyển động", gen: genVanToc },
  { id: "thong-ke-xac-suat", name: "Thống kê và xác suất", icon: "📊", adv: false, desc: "Đọc biểu đồ, tỉ số phần trăm, khả năng xảy ra", gen: genThongKe },
  { id: "nc-chuyen-dong", name: "Chuyển động nâng cao", icon: "🚄", adv: true, desc: "Hai xe gặp nhau, đuổi kịp, xuôi dòng – ngược dòng", gen: genChuyenDong },
  { id: "nc-phan-tram", name: "Phần trăm nâng cao", icon: "🏷️", adv: true, desc: "Lãi, lỗ, giảm giá, tăng giảm theo phần trăm", gen: genPhanTramNC },
  { id: "nc-hinh-ghep-the-tich", name: "Hình ghép và thể tích", icon: "🧩", adv: true, desc: "Diện tích hình ghép, bể nước, đổ nước, tăng cạnh", gen: genHinhGhep },
  { id: "nc-tinh-nhanh-tim-x", name: "Tính nhanh và tìm x", icon: "⚡", adv: true, desc: "Tính nhanh số thập phân, tìm x với số thập phân và phân số", gen: genTinhNhanhTimX },
  { id: "nc-nang-suat", name: "Năng suất, làm chung", icon: "🛠️", adv: true, desc: "Hai người làm chung, hai vòi nước, năng suất công việc", gen: genNangSuat },
  { id: "nc-day-so-trung-binh", name: "Dãy số, trung bình cộng", icon: "🧠", adv: true, desc: "Quy luật dãy số, trung bình cộng, bài toán chữ số", gen: genDayTrungBinh }
] };
})();
