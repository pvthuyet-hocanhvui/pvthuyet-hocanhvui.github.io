/* Hướng dẫn sử dụng cho phụ huynh: trang #/guide (có thể in). Nội dung bám đúng các tính năng hiện có của ứng dụng. */
(function () {
const { h } = EN;
const ul = (items) => h("ul", {}, items.map((x) => h("li", {}, x)));
const ol = (items) => h("ol", {}, items.map((x) => h("li", {}, x)));
const p = (t) => h("p", {}, t);
const note = (t) => h("p", { class: "guide-note" }, "💡 ", t);
const warn = (t) => h("p", { class: "guide-warn" }, "⚠️ ", t);

const SECTIONS = [
  ["gioi-thieu", "👋", "Ứng dụng này là gì?", () => [
    p("Học Vui là ứng dụng học miễn phí chạy ngay trên trình duyệt, dành cho học sinh tiểu học lớp 1–5 (người lớn cũng có phần luyện tiếng Anh từ A1 đến B1 và hai cấp tiếng Anh chuyên ngành IT). Không cần tài khoản, không cần cài đặt phức tạp."),
    ul([
      "Môn học: Tiếng Anh, Toán, Tiếng Việt (lớp 1–5); Tự nhiên và Xã hội (lớp 1–3); Khoa học, Lịch sử và Địa lí (lớp 4–5); Tin học (lớp 3–5).",
      "Mỗi môn có phần Cơ bản (bám chương trình trên lớp) và phần Nâng cao (khó hơn, dành cho bé muốn thử thách).",
      "Ngoài học còn có Thử thách hằng ngày, Luyện thông minh, nhiều Trò chơi (cờ vua, robot lập trình, đố vui dân gian…), phần thưởng và báo cáo cho phụ huynh."
    ]),
    note("Câu hỏi được soạn tham khảo chương trình GDPT 2018 (bộ sách Kết nối tri thức với cuộc sống) nhưng không phải sản phẩm chính thức của nhà xuất bản. Nếu thấy câu nào chưa khớp với sách hoặc bài trên lớp của bé, ba mẹ cứ lấy sách giáo khoa và lời thầy cô làm chuẩn.")
  ]],
  ["bat-dau", "🚀", "Bắt đầu nhanh (3 bước)", () => [
    ol([
      "Mở đường dẫn của ứng dụng trên điện thoại, máy tính bảng hoặc máy tính.",
      "Bấm Thêm người học, nhập tên bé (ví dụ Cún, Tý) và chọn hình đại diện. Không cần mật khẩu. Mỗi bé có một hồ sơ riêng.",
      "Ở Trang chủ chọn lớp của bé, rồi chọn môn và chủ đề muốn học."
    ]),
    note("Tên và tiến độ của bé chỉ lưu trên thiết bị đang dùng. Muốn học trên máy khác, xem mục Nhiều bé và nhiều thiết bị bên dưới.")
  ]],
  ["cai-dat", "📲", "Cài như một ứng dụng và học khi không có mạng", () => [
    p("Cài ra màn hình chính giúp mở nhanh, toàn màn hình và dùng được khi không có mạng (sau khi đã mở ít nhất một lần có mạng)."),
    ul([
      "iPhone / iPad: mở bằng Safari, bấm nút Chia sẻ, chọn Thêm vào MH chính.",
      "Android: mở bằng Chrome, bấm menu ⋮, chọn Cài đặt ứng dụng (hoặc Thêm vào Màn hình chính).",
      "Máy tính: mở bằng Chrome hoặc Edge, bấm biểu tượng cài đặt ở cuối thanh địa chỉ."
    ]),
    note("Trên iPhone, Safari có thể xóa dữ liệu của trang web không dùng trong khoảng 7 ngày nếu chưa thêm vào màn hình chính. Hãy thêm vào màn hình chính và thỉnh thoảng sao lưu tiến độ."),
    p("Khi có bản mới, ứng dụng tự tải ngầm. Nếu ba mẹ vẫn thấy bản cũ, hãy đóng hẳn ứng dụng rồi mở lại hai lần (trên iPhone có thể xóa biểu tượng và cài lại).")
  ]],
  ["menu", "🧭", "Các mục trong ứng dụng", () => [
    ul([
      "🏠 Trang chủ: chọn lớp, chọn môn, mục tiêu hôm nay và các nút Học nhanh.",
      "🎯 Thử thách: thử thách hằng ngày, gợi ý “Hôm nay em nên làm gì?”, Luyện thông minh, Sổ tay lỗi sai, Bài của cô, Đề kiểm tra. Chấm đỏ trên mục này nhắc bé chưa làm thử thách hôm nay.",
      "🎮 Trò chơi: cờ vua, xếp hình, robot lập trình, đố vui dân gian, lật thẻ, xếp chữ, bảng cửu chương, tập viết, nghe viết chính tả…",
      "🎁 Thêm: Cửa hàng, Bài của cô, Bảng xếp hạng, Dành cho phụ huynh, Danh sách từ vựng và hướng dẫn này.",
      "📊 Tiến độ: số sao, chuỗi ngày, huy hiệu và biểu đồ học tập.",
      "⚙️ Cài đặt: giao diện sáng/tối, giọng đọc và tốc độ đọc, mục tiêu mỗi ngày, sao lưu và chuyển dữ liệu."
    ])
  ]],
  ["hoc", "📚", "Cách học trong từng môn", () => [
    ul([
      "Mỗi lượt luyện thường có 10 câu. Sau khi trả lời, ứng dụng hiện đáp án và lời giải ngắn. Cuối lượt bé được xếp 1–3 sao theo tỉ lệ đúng (từ 50%, 70% và 90%).",
      "Toán: đề được sinh ngẫu nhiên nên làm mãi không hết. Trước khi trả lời có hai nút: 💡 Gợi ý cách làm (mẹo cho đúng dạng bài, không nói đáp án) và 🔍 Xem các bước (lời giải đã che đáp án). Ba mẹ nên khuyến khích bé tự thử trước rồi mới xem gợi ý.",
      "Tiếng Việt: chính tả, từ và câu, đọc hiểu (có nút nghe đọc), tập làm văn có gợi ý, dàn ý và bài mẫu. “Xem tranh kể chuyện” cho bé nhìn tranh, xem gợi ý từng tranh, rồi kể bằng giọng nói hoặc viết; ứng dụng kiểm tra bé đã nhắc đến các ý chính chưa.",
      "Tiếng Anh: thẻ từ vựng (từ bé hay quên sẽ được nhắc lại thường hơn), trắc nghiệm, luyện nghe, luyện nói, hội thoại chọn vai và Ghép câu.",
      "Tự nhiên và Xã hội, Khoa học, Lịch sử và Địa lí, Tin học: câu trắc nghiệm theo chủ đề, có tình huống và câu gõ đáp án ngắn."
    ])
  ]],
  ["bai-cua-co", "📥", "Bài của cô: đưa đề bài lên làm trắc nghiệm", () => [
    p("Ba mẹ có thể đưa bài tập cô giáo giao vào ứng dụng để bé làm dưới dạng câu hỏi trắc nghiệm hoặc điền đáp án. Vào tab Thêm hoặc Thử thách rồi chọn Bài của cô."),
    ol([
      "Bấm Thêm bài mới, đặt tên bài và chọn môn.",
      "Đưa đề vào: chọn ảnh chụp, tệp PDF, Word (.docx) hoặc tệp .txt; hoặc gõ/dán trực tiếp vào ô văn bản. Có thể chọn nhiều ảnh một lúc.",
      "Bấm Tạo câu hỏi. Ứng dụng tự tách câu, lựa chọn A/B/C/D, đáp án, giải thích. Phép tính dạng “12 + 5 = ?” được tự tính đáp án.",
      "Kiểm tra lại từng câu: sửa chữ bị nhận sai, chọn đáp án đúng, thêm hoặc xoá câu. Câu thiếu đáp án sẽ có viền đỏ và chưa thể lưu.",
      "Bấm Lưu bài. Bé vào Bài của cô, chọn Làm bài. Kết quả tính sao và hiện trong báo cáo phụ huynh."
    ]),
    ul([
      "Đọc ảnh chụp và PDF dạng ảnh quét dùng nhận dạng chữ ngay trên máy (không gửi đề đi đâu). Lần đầu cần có mạng để tải bộ nhận dạng (khoảng 10 MB), sau đó dùng được khi không có mạng. Ảnh nên chụp thẳng, rõ nét, đủ sáng.",
      "Nhận dạng chữ không hoàn hảo, nhất là chữ viết tay hoặc ảnh mờ. Hãy luôn đọc lại và đối chiếu đáp án với đề của cô.",
      "Đề chỉ có câu hỏi mà không có đáp án: ba mẹ cần tự chọn đáp án đúng ở bước kiểm tra. Ứng dụng không tự giải được các bài văn, bài tự luận.",
      "Nếu ảnh mờ hoặc chữ viết tay: dùng nút Nhờ AI chuyển đề thành câu hỏi. Sao chép câu lệnh, gửi cùng ảnh cho ChatGPT, Copilot hoặc Gemini, rồi dán kết quả vào ô văn bản."
    ]),
    warn("Khi gửi ảnh cho dịch vụ AI bên ngoài, ảnh sẽ đến dịch vụ đó. Nên che tên và thông tin cá nhân của bé."),
    note("Bài lưu trên máy đang dùng. Muốn chuyển sang máy khác hoặc gửi cho phụ huynh khác cùng lớp, bấm Chia sẻ để tải tệp .json rồi dùng Nhập bài ở máy kia. Bài nằm riêng, không đi theo mã chuyển dữ liệu học tập.")
  ]],
  ["thu-thach", "🎯", "Thử thách, Luyện thông minh và Sổ tay lỗi sai", () => [
    ul([
      "Thử thách hằng ngày: 5 câu trộn nhiều môn. Mỗi ngày hoàn thành một lần được thưởng ⭐ (đúng từ 3 câu trở lên nhận 5 ⭐, ít hơn nhận 2 ⭐); chơi thêm thì không tính thưởng.",
      "Luyện thông minh: máy chọn câu nhiều hơn ở chủ đề bé hay làm sai hoặc chưa làm. Chủ đề Nâng cao chỉ được đưa vào khi bé đã làm ít nhất 20 câu phần Cơ bản của môn đó với tỉ lệ đúng từ 80%.",
      "Hôm nay em nên làm gì?: gợi ý ngắn gọn dựa trên kết quả gần đây (ôn câu sai, luyện lại chủ đề yếu, ôn thẻ từ vựng đến hạn).",
      "Sổ tay lỗi sai: câu bé làm sai được lưu và nhắc ôn theo lịch (sau 1, 2, 4 ngày…). Làm đúng liên tiếp 3 lần thì câu đó ra khỏi sổ; làm sai lại thì tính từ đầu.",
      "Đề kiểm tra: thi thử có bấm giờ theo môn và theo học kì 1, học kì 2 hoặc cả năm."
    ])
  ]],
  ["thuong", "⭐", "Sao, chuỗi ngày và phần thưởng", () => [
    ul([
      "Bé nhận sao và điểm XP khi trả lời đúng, và nhận thêm khi chơi tốt ở một số trò chơi. Học liên tiếp nhiều ngày sẽ tạo chuỗi ngày và mở huy hiệu.",
      "Mục tiêu hằng ngày mặc định là 10 lượt luyện (mỗi câu trả lời tính một lượt); ba mẹ có thể đổi trong Cài đặt hoặc trong khu vực phụ huynh.",
      "Cửa hàng cho bé dùng sao đổi nhân vật và khung ảnh. Đây chỉ là sao trong ứng dụng, không liên quan đến tiền thật."
    ]),
    note("Gợi ý: đặt mục tiêu vừa sức để bé hoàn thành được mỗi ngày. Khen sự cố gắng và chuỗi ngày học hơn là chỉ khen điểm số.")
  ]],
  ["phu-huynh", "👪", "Khu vực phụ huynh (báo cáo học tập)", () => [
    p("Vào mục Thêm rồi chọn Dành cho phụ huynh. Lần đầu ba mẹ tạo mã PIN gồm 4 chữ số."),
    ul([
      "Báo cáo 7 ngày gần nhất: thời gian học ước tính, số câu đã làm, tỉ lệ đúng, số ngày có học và biểu đồ từng ngày.",
      "Theo môn học: bé dành thời gian cho môn nào nhiều hơn.",
      "Cần luyện thêm và Điểm mạnh: chủ đề đúng ít nhất và nhiều nhất (chỉ thống kê khi bé đã làm từ 5 câu mỗi chủ đề).",
      "Kết quả các bài kiểm tra và số thử thách hằng ngày đã hoàn thành.",
      "Điều khiển: đặt mục tiêu mỗi ngày, đổi mã PIN, xóa nhật ký (sao, điểm XP và huy hiệu vẫn được giữ).",
      "Quên mã PIN: chọn Quên mã PIN, trả lời phép tính dành cho người lớn để đặt lại."
    ]),
    warn("Mã PIN chỉ giúp bé không vô tình xem báo cáo; nó lưu trên chính thiết bị này và không phải biện pháp bảo mật cao.")
  ]],
  ["nhieu-be", "👨‍👩‍👧‍👦", "Nhiều bé và nhiều thiết bị", () => [
    ul([
      "Nhiều bé dùng chung một máy: mỗi bé một hồ sơ. Bấm vào tên bé ở thanh trên cùng để đổi người học. Có thể sửa tên, đổi hình hoặc xóa hồ sơ.",
      "Tiến độ lưu riêng trên từng thiết bị và không tự đồng bộ. Hồ sơ tạo trên iPhone sẽ không tự xuất hiện trên máy tính."
    ]),
    p("Để chuyển sang thiết bị khác:"),
    ol([
      "Trên máy cũ: Cài đặt, mục Chuyển dữ liệu sang thiết bị khác, bấm Tạo mã chuyển rồi Sao chép (hoặc Tải tệp .json).",
      "Gửi mã hoặc tệp sang máy mới (qua tin nhắn, email…).",
      "Trên máy mới: Cài đặt, mục Nhận dữ liệu, dán mã hoặc chọn tệp .json rồi bấm Nhập."
    ]),
    note("Nên sao lưu định kỳ: Cài đặt, mục Dữ liệu, bấm Sao lưu để tải tệp của bé đang học. Xóa dữ liệu trình duyệt, đổi điện thoại hoặc dùng chế độ ẩn danh có thể làm mất tiến độ chưa sao lưu.")
  ]],
  ["am-thanh", "🔊", "Âm thanh và micro", () => [
    ul([
      "Không nghe thấy tiếng: kiểm tra âm lượng, trên iPhone gạt công tắc chuông bên cạnh máy sang chế độ có tiếng, rồi vào Cài đặt bấm Thử giọng.",
      "Có thể chọn giọng đọc và tốc độ đọc trong Cài đặt. Nếu máy chưa có giọng tiếng Anh hoặc tiếng Việt, hãy tải thêm giọng trong cài đặt hệ thống của thiết bị.",
      "Luyện nói và kể chuyện bằng giọng nói cần cho phép dùng micro. Chrome và Edge trên máy tính hoặc Android chạy ổn định nhất; trên iPhone tính năng này có thể không hoạt động, khi đó bé tự đọc và tự đánh giá.",
      "Nhận diện giọng nói không hoàn hảo, nhất là với bé nhỏ. Hãy xem điểm đó như lời nhắc để bé nói rõ hơn, không phải chấm điểm chính xác."
    ]),
    warn("Trên một số trình duyệt (như Chrome), âm thanh khi nói vào micro được trình duyệt gửi đến dịch vụ nhận diện giọng nói của nhà cung cấp trình duyệt. Ứng dụng không lưu âm thanh này. Nếu ba mẹ không muốn, hãy không bật micro.")
  ]],
  ["rieng-tu", "🔒", "Quyền riêng tư và dữ liệu của bé", () => [
    ul([
      "Ứng dụng không có tài khoản, không có quảng cáo và không gửi tên, kết quả học của bé ra máy chủ nào. Mọi dữ liệu nằm trong bộ nhớ của trình duyệt trên thiết bị.",
      "Ứng dụng chạy hoàn toàn trên trang web tĩnh; các tệp nội dung được tải về máy để dùng và để học khi không có mạng.",
      "Vì dữ liệu chỉ ở trên thiết bị, thầy cô hay người khác không xem được tiến độ của bé, trừ khi ba mẹ tự chia sẻ."
    ])
  ]],
  ["dong-hanh", "🤝", "Gợi ý đồng hành cùng bé", () => [
    ul([
      "Học ngắn mỗi ngày hiệu quả hơn học dồn: khoảng 15–20 phút cho bé nhỏ, bé lớn có thể nhiều hơn một chút. Đây chỉ là gợi ý, ba mẹ điều chỉnh theo bé.",
      "Ngồi cùng bé vài phút đầu, đọc to câu hỏi, để bé tự nghĩ trước rồi mới bấm Gợi ý.",
      "Sau khi bé làm sai, đọc lời giải cùng bé và hỏi “Vì sao con chọn đáp án này?” thay vì chỉ báo đáp án.",
      "Mỗi tuần mở khu vực phụ huynh xem chủ đề bé còn yếu và cùng bé chọn chủ đề để luyện thêm.",
      "Kết thúc buổi học bằng một trò chơi hoặc việc bé thích, để việc học luôn vui."
    ])
  ]],
  ["hoi-dap", "❓", "Hỏi đáp và xử lý sự cố", () => [
    h("dl", { class: "guide-faq" },
      h("dt", {}, "Bé làm đúng mà báo sai (hoặc ngược lại)?"),
      h("dd", {}, "Với câu gõ đáp án, hãy gõ ngắn gọn đúng yêu cầu của câu hỏi (ví dụ chỉ một từ). Nếu câu hỏi có lỗi, ba mẹ cứ bỏ qua câu đó và đối chiếu sách giáo khoa."),
      h("dt", {}, "Mất tiến độ hoặc mất hồ sơ?"),
      h("dd", {}, "Thường do xóa dữ liệu trình duyệt, dùng chế độ ẩn danh, hoặc dùng trên máy khác. Hãy kiểm tra có đang dùng đúng trình duyệt và đúng thiết bị, rồi khôi phục từ tệp sao lưu nếu có."),
      h("dt", {}, "Không thấy nội dung mới?"),
      h("dd", {}, "Đóng hẳn ứng dụng, mở lại có mạng hai lần. Nếu vẫn chưa được, xóa biểu tượng trên màn hình chính rồi cài lại."),
      h("dt", {}, "Trang tải chậm hoặc trắng?"),
      h("dd", {}, "Kiểm tra kết nối mạng ở lần mở đầu tiên. Sau khi tải xong, ứng dụng chạy nhanh và dùng được khi không có mạng."),
      h("dt", {}, "Micro không hoạt động?"),
      h("dd", {}, "Kiểm tra đã cho phép dùng micro cho trang web, thử Chrome hoặc Edge. Nếu thiết bị không hỗ trợ, bé vẫn luyện nói bằng cách nghe mẫu, đọc to và tự đánh giá."),
      h("dt", {}, "Bé nhỏ chưa đọc thạo thì sao?"),
      h("dd", {}, "Ở lớp 1–2, ba mẹ có thể ngồi đọc câu hỏi cùng bé. Nhiều câu hỏi và đoạn đọc có nút 🔊 nghe đọc; hãy dùng nút này để bé nghe trước khi trả lời."))
  ]],
  ["bang-nhanh", "🗂️", "Bảng tóm tắt môn học theo lớp", () => [
    h("div", { class: "guide-table", role: "table", "aria-label": "Môn học theo lớp" },
      [["Môn", "Lớp 1", "Lớp 2", "Lớp 3", "Lớp 4", "Lớp 5"],
        ["Tiếng Anh", "✔", "✔", "✔", "✔", "✔"],
        ["Toán", "✔", "✔", "✔", "✔", "✔"],
        ["Tiếng Việt", "✔", "✔", "✔", "✔", "✔"],
        ["Tự nhiên và Xã hội", "✔", "✔", "✔", "", ""],
        ["Khoa học", "", "", "", "✔", "✔"],
        ["Lịch sử và Địa lí", "", "", "", "✔", "✔"],
        ["Tin học", "", "", "✔", "✔", "✔"]].map((row, i) =>
        h("div", { class: "guide-row" + (i === 0 ? " head" : ""), role: "row" }, row.map((c) => h("span", { role: i === 0 ? "columnheader" : "cell" }, c)))))
  ]]
];

EN.routes.guide = (root) => {
  root.append(h("a", { class: "back guide-noprint", href: "#/more" }, "← Thêm"),
    h("h2", {}, "📘 Hướng dẫn dành cho phụ huynh"),
    h("p", { class: "muted" }, "Cách dùng Học Vui để đồng hành cùng bé. Bấm vào từng mục để mở hoặc đóng."));
  root.append(h("div", { class: "row guide-noprint" },
    h("button", { class: "btn ghost small", type: "button", onclick: () => root.querySelectorAll("details.guide-sec").forEach((d) => (d.open = true)) }, "Mở tất cả"),
    h("button", { class: "btn ghost small", type: "button", onclick: () => root.querySelectorAll("details.guide-sec").forEach((d) => (d.open = false)) }, "Đóng tất cả"),
    h("button", { class: "btn ghost small", type: "button", onclick: () => { root.querySelectorAll("details.guide-sec").forEach((d) => (d.open = true)); setTimeout(() => window.print(), 50); } }, "🖨️ In hướng dẫn")));
  SECTIONS.forEach(([id, icon, title, body], i) =>
    root.append(h("details", { class: "card guide-sec", id: "g-" + id, open: i < 2 },
      h("summary", {}, h("span", { class: "gicon", "aria-hidden": "true" }, icon), h("b", {}, title)), h("div", { class: "guide-body" }, body()))));
  root.append(h("p", { class: "muted center guide-noprint" }, "Chúc bé học vui và ba mẹ đồng hành thật nhẹ nhàng! 💛"));
};
})();
