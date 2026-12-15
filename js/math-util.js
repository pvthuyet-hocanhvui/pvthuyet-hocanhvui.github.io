/* Công cụ sinh câu hỏi Toán: số ngẫu nhiên, định dạng số kiểu Việt Nam, dựng câu hỏi */
window.MATH = window.MATH || { grades: {} };
(function () {
const u = MATH.u = {};

u.rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
u.pick = (a) => a[Math.floor(Math.random() * a.length)];
u.shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// 1234 -> "1234"; 12345 -> "12 345"; 3.5 -> "3,5" (dấu cách ngắt nhóm, dấu phẩy thập phân)
u.fmt = (n) => {
  if (typeof n === "string") return n;
  const r = Math.round(n * 1e6) / 1e6;
  const [i, d] = String(Math.abs(r)).split(".");
  const g = i.length >= 5 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") : i;
  return (r < 0 ? "-" : "") + g + (d ? "," + d : "");
};

// Phân số hiển thị đẹp: {3/4}. Dùng trong text, đáp án, lựa chọn.
u.f = (n, d) => `{${n}/${d}}`;
u.gcd = (a, b) => (b ? u.gcd(b, a % b) : Math.abs(a));
u.lcm = (a, b) => (a / u.gcd(a, b)) * b;
u.simplify = (n, d) => { const g = u.gcd(n, d); return [n / g, d / g]; };
u.rep = (e, n) => Array(n).fill(e).join("");

// Một số tên riêng dùng trong bài toán có lời văn
u.names = ["Nam", "Lan", "Mai", "Hà", "Bình", "An", "Minh", "Hoa", "Tú", "Linh", "Dũng", "Thảo", "Huy", "Phương", "Khoa", "Ngọc"];

// Tạo n số khác đáp án, gần đáp án (để làm đáp án nhiễu). opt: {min, max, step}
u.near = (ans, n = 3, opt = {}) => {
  const step = opt.step || 1, out = new Set();
  const min = opt.min != null ? opt.min : -Infinity, max = opt.max != null ? opt.max : Infinity;
  let tries = 0;
  while (out.size < n && tries++ < 200) {
    const k = u.rnd(1, 4 + Math.floor(tries / 20)) * step * (Math.random() < 0.5 ? -1 : 1);
    const v = Math.round((ans + k) * 1e6) / 1e6;
    if (v !== ans && v >= min && v <= max) out.add(v);
  }
  return [...out];
};

/* ----- Dựng câu hỏi -----
 * Câu hỏi trả về có dạng:
 *   { text, answer, explain, choices?, visual?, unit?, alts?, hint? }
 *   text    : đề bài (có thể xuống dòng bằng \n; phân số viết {a/b} hoặc u.f(a,b))
 *   answer  : đáp án đúng (chuỗi; số hoặc chữ). Với câu chọn, phải trùng đúng một phần tử trong choices.
 *   explain : lời giải ngắn, hiển thị sau khi trả lời
 *   choices : (tuỳ chọn) mảng chuỗi -> hiển thị dạng trắc nghiệm; không có -> học sinh gõ đáp án
 *   visual  : (tuỳ chọn) dòng emoji/hình minh hoạ cỡ lớn
 *   unit    : (tuỳ chọn) đơn vị hiển thị sau ô nhập (vd "cm", "m²")
 *   alts    : (tuỳ chọn) các đáp án khác cũng chấp nhận
 */
u.input = (text, answer, explain, extra) =>
  ({ text, answer: u.fmt(answer), explain: explain || "", ...(extra || {}) });

u.choice = (text, answer, wrongs, explain, extra) => {
  const a = u.fmt(answer);
  const list = [...new Set([a, ...wrongs.map(u.fmt)])];
  return { text, answer: a, choices: u.shuffle(list), explain: explain || "", ...(extra || {}) };
};

// Câu chọn kiểu số: tự sinh đáp án nhiễu gần đáp án
u.numChoice = (text, answer, explain, extra, opt) =>
  u.choice(text, answer, u.near(answer, 3, opt), explain, extra);
})();
