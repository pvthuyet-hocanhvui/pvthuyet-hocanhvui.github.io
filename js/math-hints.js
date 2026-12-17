/* Gợi ý cách giải Toán: mẹo theo từng chủ đề + các bước giải (lời giải đã che đáp án) */
(function () {
// Khoá "lớp:mã chủ đề"
const TIPS = {
  // ===== Lớp 1 =====
  "1:so-0-10": "Đếm từng vật, chạm vào mỗi vật một lần. Số nào đứng sau thì lớn hơn. Số 0 nghĩa là không có gì.",
  "1:lam-quen-hinh": "Nhìn kĩ cạnh và góc: hình vuông có 4 cạnh bằng nhau, hình tròn không có cạnh, tam giác có 3 cạnh, hình chữ nhật có 4 cạnh (2 dài, 2 ngắn).",
  "1:cong-tru-10": "Cộng là gộp lại, trừ là bớt đi. Em có thể đếm thêm trên ngón tay hoặc vẽ chấm tròn rồi đếm.",
  "1:so-den-20": "Số từ 11 đến 19 gồm 1 chục và một vài đơn vị. Ví dụ 14 = 10 + 4. Số lớn hơn là số đứng sau khi đếm.",
  "1:cong-tru-20": "Cộng qua 10: tách số để đủ 10 trước, rồi cộng phần còn lại. Ví dụ 8 + 5: 8 + 2 = 10, 10 + 3 = 13.",
  "1:so-den-100": "Số có hai chữ số gồm chục và đơn vị. So sánh chữ số hàng chục trước, nếu bằng nhau mới so sánh hàng đơn vị.",
  "1:cong-tru-100": "Đặt tính theo cột: đơn vị cộng (trừ) đơn vị, chục cộng (trừ) chục. Làm từ phải sang trái.",
  "1:do-do-dai": "Đặt vạch 0 của thước trùng với đầu vật, đọc số ở đầu kia. Dài hơn là có số cm lớn hơn.",
  "1:xem-gio": "Kim ngắn chỉ giờ, kim dài chỉ phút. Giờ đúng thì kim dài chỉ số 12. Một tuần có 7 ngày.",
  "1:bai-toan-co-loi-van": "Đọc kĩ đề: \"thêm, tất cả, nhiều hơn\" thường là phép cộng; \"bớt, còn lại, ít hơn\" thường là phép trừ.",
  "1:nc-quy-luat": "Nhìn các số (hình) liền nhau xem mỗi lần tăng hay giảm bao nhiêu, hoặc hình nào lặp lại, rồi viết tiếp.",
  "1:nc-so-bi-che": "Dùng phép tính ngược: ? + 3 = 8 thì ? = 8 − 3. Hoặc thử từng số cho đến khi đúng.",
  "1:nc-dien-dau-tinh-nhanh": "Thử điền dấu + hoặc − rồi tính, xem kết quả có đúng không. Tính từ trái sang phải.",
  "1:nc-lon-be-xep-thu-tu": "Nhìn chữ số hàng chục trước. Tìm số lớn nhất (bé nhất) rồi gạch đi, làm tiếp với các số còn lại.",
  "1:nc-hon-kem-hai-buoc": "Chia bài toán thành hai bước: tính số chưa biết thứ nhất, rồi dùng nó để tính tiếp.",
  "1:nc-vi-tri-thu-tu": "Vẽ các bạn thành một hàng, ghi số thứ tự dưới mỗi bạn. Đếm từ phía đề bài nói.",

  // ===== Lớp 2 =====
  "2:so-den-100": "Số có hai chữ số: chữ số trái là chục, chữ số phải là đơn vị. Liền trước kém 1, liền sau hơn 1.",
  "2:cong-tru-qua-10": "Tách số để tròn chục: 9 + 6 → 9 + 1 = 10, 10 + 5 = 15. Với phép trừ: 15 − 7 = 15 − 5 − 2.",
  "2:nhieu-hon-it-hon": "\"Nhiều hơn\" thì cộng, \"ít hơn\" thì trừ. Chú ý xem đề so sánh ai với ai.",
  "2:cong-tru-100": "Đặt tính thẳng cột, làm từ phải sang trái. Nếu cộng quá 9 thì viết số đơn vị và nhớ 1 sang hàng chục.",
  "2:phep-nhan": "Nhân là cộng các số bằng nhau: 5 × 3 = 5 + 5 + 5. Bảng nhân 2: đếm cách 2, bảng nhân 5: đếm cách 5.",
  "2:phep-chia": "Chia là chia đều thành các phần bằng nhau. Dùng bảng nhân để tìm: 10 : 2 = ? vì 2 × ? = 10.",
  "2:nhan-chia-3-4": "Đếm cách 3 (3, 6, 9...) hoặc cách 4 (4, 8, 12...). Phép chia là ngược lại của phép nhân.",
  "2:so-den-1000": "Số có ba chữ số gồm trăm, chục, đơn vị. So sánh hàng trăm trước, bằng nhau thì so sánh hàng chục.",
  "2:don-vi-do": "Nhớ: 1 m = 10 dm, 1 km = 1000 m, 1 m = 1000 mm, 1 lít là đơn vị đo nước. Đổi về cùng đơn vị rồi so sánh.",
  "2:duong-gap-khuc-chu-vi": "Cộng độ dài tất cả các đoạn (các cạnh) lại với nhau. Nhớ ghi đơn vị đo.",
  "2:xem-dong-ho": "Kim ngắn chỉ giờ, kim dài chỉ số nào thì đọc số đó nhân 5 ra phút. Buổi chiều, tối thì giờ cộng thêm 12.",
  "2:ngay-thang": "Một tuần có 7 ngày, một năm có 12 tháng. Xem tờ lịch: đếm ngày liên tiếp theo hàng.",
  "2:cong-tru-1000": "Đặt tính thẳng cột: đơn vị, chục, trăm. Làm từ phải sang trái, nhớ khi quá 9, mượn khi không đủ trừ.",
  "2:toan-loi-van": "Tìm cái đề cho, cái đề hỏi. Chọn phép tính: gộp lại thì cộng, bớt thì trừ, nhiều nhóm bằng nhau thì nhân, chia đều thì chia.",
  "2:tim-x": "Phép cộng: x = tổng − số hạng đã biết. Phép trừ: số trừ = số bị trừ − hiệu. Phép nhân: x = tích : thừa số đã biết.",
  "2:quy-luat-day-so": "Hiệu hai số liền nhau cho biết quy luật: cộng thêm hay nhân lên một số nhất định, rồi viết tiếp.",
  "2:nhieu-buoc": "Tách thành hai bước: tính cái cần để làm tiếp, rồi mới tính cái đề hỏi. Viết kết quả từng bước.",
  "2:o-vuong-chu-so": "Làm từ hàng đơn vị. Tìm chữ số bị che sao cho phép tính đúng, nhớ chú ý số nhớ.",
  "2:gap-chia-tuoi": "Gấp lên nhiều lần: lấy nhân. Chia thành các phần bằng nhau: lấy chia. Bài toán tuổi: năm nay hơn nhau bao nhiêu thì mãi mãi hơn nhau bấy nhiêu.",
  "2:bieu-thuc": "Tính trong ngoặc trước. Không có ngoặc thì nhân, chia trước; cộng, trừ sau; cùng cấp thì từ trái sang phải.",
  "2:tien-can-dem": "Tiền: đổi về cùng loại tờ rồi cộng, trừ. Cân thăng bằng: hai bên bằng nhau. Suy luận: loại dần các khả năng sai.",

  // ===== Lớp 3 =====
  "3:bang-nhan-chia": "Dùng bảng nhân để chia: 56 : 7 = 8 vì 7 × 8 = 56. Nếu quên, cộng liên tiếp các số bằng nhau.",
  "3:gap-giam-so-lan": "Gấp lên n lần: nhân với n. Giảm đi n lần: chia cho n. Số lớn gấp mấy lần số bé: lấy số lớn chia số bé.",
  "3:nhan-chia-nhieu-chu-so": "Nhân từ phải sang trái, nhớ sang hàng bên cạnh. Chia từ trái sang phải: chia, nhân, trừ, hạ.",
  "3:chia-co-du": "Chia xong còn thừa phần nhỏ hơn số chia: đó là số dư. Kiểm tra: thương × số chia + số dư = số bị chia.",
  "3:bieu-thuc": "Tính trong ngoặc trước. Không có ngoặc: nhân, chia trước, cộng, trừ sau. Cùng cấp thì từ trái sang phải.",
  "3:so-den-100000": "Đọc số theo lớp từ trái sang phải. Làm tròn đến hàng nào thì nhìn chữ số hàng ngay bên phải: từ 5 trở lên thì tăng 1.",
  "3:cong-tru-100000": "Đặt tính thẳng hàng, tính từ phải sang trái. Cộng nhớ khi quá 9, trừ mượn khi không đủ.",
  "3:don-vi-do-tien": "Nhớ các bậc đổi: 1 km = 1000 m, 1 m = 10 dm = 100 cm, 1 kg = 1000 g, 1 l = 1000 ml. Đổi về cùng đơn vị rồi tính.",
  "3:chu-vi-dien-tich": "Chu vi chữ nhật = (dài + rộng) × 2. Diện tích = dài × rộng. Chu vi hình vuông = cạnh × 4, diện tích = cạnh × cạnh.",
  "3:goc-hinh-hoc": "Góc vuông giống góc quyển vở. Đường kính = 2 × bán kính. Trung điểm chia đoạn thẳng thành hai phần bằng nhau.",
  "3:thoi-gian": "1 giờ = 60 phút, 1 ngày = 24 giờ. Tháng có 28/29, 30 hoặc 31 ngày. Đọc kim dài ra phút (số × 5).",
  "3:thong-ke-kha-nang": "Đọc kĩ tiêu đề cột và hàng của bảng. Chắc chắn là luôn xảy ra, không thể là không bao giờ xảy ra.",
  "3:toan-loi-van": "Tách thành hai bước, tìm số cần dùng trước. Viết lời giải ngắn gọn cho từng phép tính.",
  "3:tim-x": "Nhớ quy tắc ngược: tìm số hạng = tổng − số hạng kia; số bị trừ = hiệu + số trừ; thừa số = tích : thừa số kia; số bị chia = thương × số chia.",
  "3:rut-ve-don-vi": "Bước 1: tìm giá trị của MỘT đơn vị (chia). Bước 2: nhân lên với số đơn vị cần tìm.",
  "3:gap-hon-kem": "Đọc xem đề so sánh \"gấp\" (nhân) hay \"nhiều hơn / ít hơn\" (cộng, trừ). Vẽ sơ đồ đoạn thẳng cho dễ nhìn.",
  "3:quy-luat-day-so": "Tìm hiệu (hoặc thương) giữa hai số liền nhau. Nếu cộng thêm cùng một số thì là quy luật cộng.",
  "3:chu-vi-dien-tich-nang-cao": "Vẽ hình ra nháp. Biết chu vi, tìm nửa chu vi = (dài + rộng), rồi tìm từng cạnh. Hình ghép: tính các phần rồi cộng.",
  "3:tinh-kheo-suy-luan": "Nhóm các số tròn chục, tròn trăm lại với nhau để tính nhanh. Bài toán đếm, trồng cây: vẽ sơ đồ ra nháp.",

  // ===== Lớp 4 =====
  "4:so-den-lop-trieu": "Chia số thành các lớp 3 chữ số từ phải sang trái (đơn vị, nghìn, triệu). Đọc từng lớp rồi thêm tên lớp.",
  "4:day-so-chan-le": "Số chẵn tận cùng là 0, 2, 4, 6, 8; số lẻ tận cùng là 1, 3, 5, 7, 9. Hai số tự nhiên liên tiếp hơn kém nhau 1.",
  "4:cong-tru-nhieu-chu-so": "Đặt tính thẳng hàng. Cộng: nhớ sang hàng trước. Trừ: mượn khi cần. Thử lại: hiệu + số trừ = số bị trừ.",
  "4:nhan-chia-nhieu-chu-so": "Nhân: lần lượt nhân từng chữ số rồi cộng các tích riêng, nhớ dịch hàng. Chia: ước lượng thương, nhân lại rồi trừ.",
  "4:tinh-chat-bieu-thuc": "Thứ tự: ngoặc → nhân, chia → cộng, trừ. Dùng tính chất: a × (b + c) = a × b + a × c.",
  "4:don-vi-do": "1 tạ = 10 yến = 100 kg; 1 tấn = 10 tạ; 1 phút = 60 giây; 1 thế kỉ = 100 năm; 1 m² = 100 dm².",
  "4:goc-vuong-goc-song-song": "Góc nhọn nhỏ hơn góc vuông, góc tù lớn hơn góc vuông. Hai đường thẳng vuông góc tạo thành 4 góc vuông; song song thì không bao giờ cắt nhau.",
  "4:hinh-binh-hanh-hinh-thoi": "Hình bình hành: S = đáy × chiều cao. Hình thoi: S = (đường chéo 1 × đường chéo 2) : 2. Chu vi: cộng 4 cạnh.",
  "4:trung-binh-cong": "Trung bình cộng = tổng các số : số các số. Nhớ cộng hết rồi chia cho số lượng số hạng.",
  "4:tim-hai-so-tong-hieu": "Số lớn = (tổng + hiệu) : 2; số bé = (tổng − hiệu) : 2. Hoặc lấy tổng trừ số lớn.",
  "4:phan-so": "Rút gọn: chia cả tử và mẫu cho cùng một số. Quy đồng: đưa về cùng mẫu số. So sánh: cùng mẫu thì tử lớn hơn là lớn hơn.",
  "4:phep-tinh-phan-so": "Cộng, trừ: quy đồng mẫu rồi cộng, trừ tử. Nhân: tử × tử, mẫu × mẫu. Chia: nhân với phân số đảo ngược.",
  "4:ti-so-ban-do": "Tổng – tỉ: chia tổng thành số phần bằng nhau, tìm giá trị 1 phần. Bản đồ: độ dài thật = độ dài trên bản đồ × mẫu số tỉ lệ.",
  "4:thong-ke-kha-nang": "Đọc kĩ trục và chú giải của biểu đồ cột. Khả năng xảy ra: so sánh số lượng từng loại.",
  "4:tong-hieu-ti-nang-cao": "Vẽ sơ đồ đoạn thẳng: biểu diễn số bé, số lớn bằng các phần. Tìm giá trị 1 phần rồi suy ra từng số.",
  "4:tinh-nhanh": "Nhóm các số cộng thành số tròn, đưa thừa số chung ra ngoài: a × b + a × c = a × (b + c).",
  "4:tim-x-nang-cao": "Làm từng bước từ ngoài vào trong, dùng phép tính ngược. Với phân số, nhớ quy tắc ngược: chia thành nhân, nhân thành chia.",
  "4:quy-luat-day-so": "Tìm hiệu hoặc thương giữa hai số liền nhau, hoặc tổng hai số liền trước (Fibonacci). Số hạng thứ n: viết công thức theo n.",
  "4:trung-binh-cong-nang-cao": "Tổng = trung bình cộng × số số hạng. Thêm hay bớt một số hạng thì tính lại tổng rồi chia cho số số hạng mới.",
  "4:chu-so-dem-suy-luan": "Liệt kê có hệ thống để không sót, không trùng. Chữ số đầu không được bằng 0. Suy luận: loại dần các khả năng sai.",

  // ===== Lớp 5 =====
  "5:on-phan-so": "Cộng, trừ: cùng mẫu số. Nhân: tử × tử, mẫu × mẫu. Chia: nhân với phân số đảo ngược. Hỗn số: đổi ra phân số trước khi tính.",
  "5:so-thap-phan": "Dấu phẩy chia phần nguyên và phần thập phân. So sánh phần nguyên trước, bằng nhau thì so sánh phần thập phân theo từng hàng.",
  "5:cong-tru-thap-phan": "Đặt dấu phẩy thẳng cột, viết thêm chữ số 0 nếu cần cho đủ hàng, tính như số tự nhiên rồi đặt dấu phẩy.",
  "5:nhan-thap-phan": "Nhân với 10; 100; 1000: dịch dấu phẩy sang phải 1; 2; 3 chữ số. Nhân thường: bỏ dấu phẩy, nhân, rồi đếm số chữ số thập phân ở cả hai thừa số.",
  "5:chia-thap-phan": "Chia cho 10; 100; 1000: dịch dấu phẩy sang trái. Chia cho số thập phân: nhân cả hai số với 10, 100... để số chia thành số tự nhiên.",
  "5:doi-don-vi-do": "Đơn vị liền kề độ dài, khối lượng hơn kém 10 lần; diện tích hơn kém 100 lần; thể tích hơn kém 1000 lần.",
  "5:ti-so-phan-tram": "Tỉ số phần trăm của a và b = a : b × 100%. a% của số b = b × a : 100.",
  "5:bai-toan-ti-le": "Tỉ lệ thuận: tăng gấp mấy lần thì gấp bấy nhiêu. Tỉ lệ nghịch: tăng gấp mấy lần thì giảm đi bấy nhiêu. Rút về đơn vị trước.",
  "5:tam-giac-hinh-thang": "Tam giác: S = đáy × chiều cao : 2. Hình thang: S = (đáy lớn + đáy bé) × chiều cao : 2. Nhớ cùng đơn vị đo.",
  "5:hinh-tron": "Chu vi C = đường kính × 3,14 = bán kính × 2 × 3,14. Diện tích S = bán kính × bán kính × 3,14.",
  "5:hinh-hop-lap-phuong": "Diện tích xung quanh = chu vi đáy × chiều cao. Toàn phần = xung quanh + 2 × đáy. Thể tích hộp = dài × rộng × cao; lập phương = cạnh × cạnh × cạnh.",
  "5:so-do-thoi-gian": "Đổi 1 giờ = 60 phút, 1 phút = 60 giây. Cộng, trừ từng đơn vị rồi đổi nếu vượt 60. Nhân, chia: nhân (chia) từng phần rồi đổi.",
  "5:van-toc": "v = s : t; s = v × t; t = s : v. Chú ý đổi về cùng đơn vị (km, giờ hoặc m, phút).",
  "5:thong-ke-xac-suat": "Đọc kĩ tiêu đề của biểu đồ. Tỉ số phần trăm = số cần tìm : tổng × 100%. Khả năng xảy ra: so sánh số lượng.",
  "5:nc-chuyen-dong": "Hai xe đi ngược chiều gặp nhau: thời gian = quãng đường : (v1 + v2). Đuổi kịp: thời gian = khoảng cách : (v lớn − v bé). Xuôi dòng: vận tốc thuyền + vận tốc dòng nước.",
  "5:nc-phan-tram": "Xác định lấy phần trăm của số nào. Giảm a%: còn lại (100 − a)% giá cũ. Lãi: giá bán − giá vốn; tỉ số lãi tính theo giá vốn.",
  "5:nc-hinh-ghep-the-tich": "Chia hình ghép thành hình đơn giản, tính từng phần rồi cộng (hoặc trừ). Thể tích nước = diện tích đáy × chiều cao mực nước.",
  "5:nc-tinh-nhanh-tim-x": "Đặt thừa số chung ra ngoài, nhóm các số cho tròn. Tìm x: dùng phép tính ngược, từng bước từ ngoài vào trong.",
  "5:nc-nang-suat": "Làm riêng: tìm phần việc làm được trong 1 giờ (1 ngày). Làm chung: cộng các phần việc trong 1 đơn vị thời gian, rồi lấy 1 chia cho tổng đó.",
  "5:nc-day-so-trung-binh": "Tìm quy luật cộng, nhân giữa các số liền nhau. Trung bình cộng = tổng : số các số hạng. Bài toán chữ số: liệt kê có thứ tự."
};

// Mẹo chung khi chủ đề chưa có gợi ý riêng
const GENERIC = "Đọc kĩ đề, gạch chân cái đã cho và cái cần tìm. Nếu có thể, vẽ hình hoặc sơ đồ ra nháp, rồi chọn phép tính phù hợp.";

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Che đáp án trong lời giải để chỉ còn lại các bước làm.
// Ưu tiên che các lần xuất hiện sau dấu "=" đầu tiên (kết quả), nếu không có thì che lần xuất hiện cuối.
const mask = (explain, answer) => {
  const text = String(explain || ""), ans = String(answer == null ? "" : answer).trim();
  if (!text || !ans || ans.length > 14) return null;
  const re = new RegExp("(?<![\\d,])" + esc(ans) + "(?!\\d|,\\d)", "g");
  const hits = [...text.matchAll(re)].map((m) => m.index);
  if (!hits.length) return null;
  const eq = text.indexOf("=");
  const after = eq >= 0 ? hits.filter((i) => i > eq) : [];
  const cut = new Set(after.length ? after : [hits[hits.length - 1]]);
  let out = "", last = 0;
  for (const i of hits) {
    if (!cut.has(i)) continue;
    out += text.slice(last, i) + "❓";
    last = i + ans.length;
  }
  return out + text.slice(last);
};

// Gợi ý của một chủ đề có thể là một chuỗi, hoặc danh sách [[mẫu regex theo đề bài, gợi ý], ...] để gợi ý đúng dạng câu hỏi
// (phần tử cuối với mẫu rỗng "" là gợi ý mặc định). Gợi ý từ MATH_TIPS (js/math-tips-g*.js) được ưu tiên hơn TIPS.
const pickTip = (entry, text) => {
  if (typeof entry === "string") return entry;
  if (Array.isArray(entry)) for (const [re, tip] of entry) if (!re || new RegExp(re, "i").test(text)) return tip;
  return null;
};

// Trả về { tip, steps } cho một câu Toán (steps có thể rỗng)
EN.mathHint = (q) => {
  if (!q || q.subj !== "math") return null;
  const k = `${q.g}:${q.tid}`, text = String(q.text || "");
  const tip = pickTip((window.MATH_TIPS || {})[k], text) || pickTip(TIPS[k], text) || GENERIC;
  const steps = mask(q.explain, q.answer);
  return { tip: q.hint ? `${q.hint} ${tip}` : tip, steps };
};
EN.mathHintTest = { TIPS, mask, pickTip };
})();
