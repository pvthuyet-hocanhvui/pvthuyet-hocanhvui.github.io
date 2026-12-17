/* Bổ sung dữ liệu Tiếng Việt lớp 2 (đợt 2) – Kết nối tri thức với cuộc sống */

/* Từ ngữ theo chủ điểm */
EXT.items("vi", 2, "tu-ngu-theo-chu-diem", [
  { q: "Từ nào chỉ người thân trong họ hàng bên mẹ?", choices: ["chú", "dì", "bác"], a: 1, explain: "Chị hoặc em gái của mẹ gọi là “dì”.", say: "dì" },
  { q: "Từ nào chỉ đồ dùng trong nhà bếp?", choices: ["bút mực", "cái nồi", "cặp sách"], a: 1, explain: "“Cái nồi” dùng để nấu ăn trong nhà bếp.", say: "cái nồi", emoji: "🍲" },
  { q: "Từ nào chỉ người làm việc ở trường học?", choices: ["thầy giáo", "kỹ sư", "phi công"], a: 0, explain: "Thầy giáo dạy học ở trường.", say: "thầy giáo", emoji: "👨‍🏫" },
  { q: "Từ nào sau đây chỉ một hiện tượng thiên nhiên?", choices: ["cái cuốc", "sấm chớp", "bàn học"], a: 1, explain: "“Sấm chớp” xuất hiện khi trời mưa giông, là hiện tượng thiên nhiên.", say: "sấm chớp", emoji: "⛈️" },
  { q: "Chú công an làm nhiệm vụ gì?", choices: ["giữ gìn trật tự, an toàn", "trồng rau, nuôi gà", "dạy học sinh học bài"], a: 0, explain: "Chú công an giữ gìn trật tự, an toàn cho mọi người.", say: "chú công an" },
  { q: "Tìm từ khác nhóm với ba từ còn lại:", choices: ["mưa", "gió", "bàn ghế", "nắng"], a: 2, explain: "Mưa, gió, nắng là hiện tượng thiên nhiên; bàn ghế là đồ vật." },
  { q: "Từ nào chỉ hoạt động của bác sĩ?", choices: ["khám bệnh", "gặt lúa", "lái xe"], a: 0, explain: "Bác sĩ khám bệnh cho mọi người.", say: "khám bệnh", emoji: "🩺" },
  { q: "Từ nào chỉ cảnh đẹp của quê hương?", choices: ["dòng sông", "cái thước", "tủ lạnh"], a: 0, explain: "“Dòng sông” là cảnh đẹp ở quê hương.", say: "dòng sông", emoji: "🏞️" },
  { q: "Vật nào dùng để viết bài ở lớp?", choices: ["quyển vở", "cái chảo", "chiếc quạt"], a: 0, explain: "“Quyển vở” dùng để viết bài.", say: "quyển vở", emoji: "📒" },
  { q: "Người chữa cháy, cứu người khi có hỏa hoạn gọi là gì? (gõ 2 từ)", answer: "lính cứu hỏa", alts: ["chú lính cứu hỏa", "cứu hỏa", "linh cuu hoa"], explain: "Lính cứu hỏa dập lửa và cứu người khi có cháy.", emoji: "🚒" },
  { q: "Anh hoặc em trai của bố, em gọi là gì? (gõ 1 từ)", answer: "chú", alts: ["chu"], explain: "Em trai của bố gọi là “chú”; anh trai của bố gọi là “bác”." },
  { q: "Mùa nào trời nóng nhất trong năm? (gõ 1 từ)", answer: "hạ", alts: ["mùa hạ", "hè", "mùa hè", "ha"], explain: "Mùa hạ (mùa hè) có thời tiết nóng bức.", emoji: "☀️" }
]);

/* Câu: Ai là gì? Ai làm gì? Ai thế nào? */
EXT.items("vi", 2, "kieu-cau", [
  { q: "Câu “Chị Hai là người học giỏi nhất nhà.” thuộc mẫu câu nào?", choices: ["Ai làm gì?", "Ai là gì?", "Ai thế nào?"], a: 1, explain: "Câu có từ “là”, giới thiệu chị Hai là người như thế nào.", say: "chị Hai là người học giỏi nhất nhà" },
  { q: "Câu “Đàn gà con chạy theo mẹ.” thuộc mẫu câu nào?", choices: ["Ai thế nào?", "Ai là gì?", "Ai làm gì?"], a: 2, explain: "“chạy theo mẹ” là hoạt động của đàn gà con.", say: "đàn gà con chạy theo mẹ", emoji: "🐥" },
  { q: "Câu “Bầu trời hôm nay trong xanh.” thuộc mẫu câu nào?", choices: ["Ai thế nào?", "Ai làm gì?", "Ai là gì?"], a: 0, explain: "“trong xanh” nói về đặc điểm của bầu trời.", say: "bầu trời hôm nay trong xanh" },
  { q: "Trong câu “Bạn Mai tưới cây ngoài vườn.”, bộ phận nào trả lời câu hỏi “Ai?”", choices: ["tưới cây ngoài vườn", "Bạn Mai", "cây ngoài vườn"], a: 1, explain: "“Bạn Mai” là người thực hiện việc tưới cây.", say: "bạn Mai tưới cây ngoài vườn" },
  { q: "Trong câu “Con sông quê em rất hiền hòa.”, bộ phận nào trả lời câu hỏi “thế nào?”", choices: ["Con sông quê em", "rất hiền hòa", "quê em"], a: 1, explain: "“rất hiền hòa” nói về đặc điểm của con sông.", say: "con sông quê em rất hiền hòa" },
  { q: "Trong các câu sau, câu nào thuộc mẫu Ai làm gì?", choices: ["Ông em là thợ mộc.", "Ông em đang đóng chiếc bàn.", "Ông em rất khéo tay."], a: 1, explain: "“đang đóng chiếc bàn” là việc ông làm." },
  { q: "Trong các câu sau, câu nào thuộc mẫu Ai thế nào?", choices: ["Bạn Hùng chạy ra sân.", "Bạn Hùng là lớp trưởng.", "Bạn Hùng rất dũng cảm."], a: 2, explain: "“rất dũng cảm” nói về đặc điểm của bạn Hùng." },
  { q: "Trong các câu sau, câu nào thuộc mẫu Ai là gì?", choices: ["Hà Nội là thủ đô của nước ta.", "Hà Nội rất đẹp.", "Hà Nội đón nhiều khách."], a: 0, explain: "Câu có từ “là”, cho biết Hà Nội là gì." },
  { q: "Chọn bộ phận để hoàn chỉnh câu theo mẫu Ai thế nào?: “Chiếc áo mới của em …”", choices: ["đang bay", "rất đẹp", "là quà của mẹ"], a: 1, explain: "“rất đẹp” nói về đặc điểm của chiếc áo." },
  { q: "Chọn bộ phận để hoàn chỉnh câu theo mẫu Ai làm gì?: “Các bạn học sinh …”", choices: ["là những cô bé ngoan", "đang chăm chú nghe giảng", "rất xinh xắn"], a: 1, explain: "“đang chăm chú nghe giảng” là việc các bạn làm." },
  { q: "Trong câu “Quả cam rất ngọt.”, từ chỉ đặc điểm là từ nào? (gõ 1 từ)", answer: "ngọt", alts: ["rất ngọt", "ngot"], explain: "“ngọt” nói về đặc điểm của quả cam." },
  { q: "Trong câu “Bố em là kỹ sư.”, bộ phận trả lời câu hỏi “là gì?” là gì? (gõ 2 từ)", answer: "kỹ sư", alts: ["là kỹ sư", "ky su", "kĩ sư"], explain: "“kỹ sư” cho biết bố em là gì." }
]);

  /* Dấu câu và sắp xếp câu */
  EXT.items("vi", 2, "dau-cau-sap-xep", [
    { q: "Điền dấu thích hợp vào chỗ trống: Em đã làm xong bài tập …", choices: ["?", ".", ","], a: 1, explain: "Đây là câu kể nên cuối câu dùng dấu chấm." },
    { q: "Điền dấu thích hợp vào chỗ trống: Sao hôm nay bạn đến muộn thế …", choices: ["!", ".", "?"], a: 2, explain: "Đây là câu hỏi nên cuối câu dùng dấu chấm hỏi." },
    { q: "Điền dấu thích hợp vào chỗ trống: Chà, con diều bay cao quá …", choices: ["!", "?", ","], a: 0, explain: "Câu bộc lộ cảm xúc ngạc nhiên nên dùng dấu chấm than." },
    { q: "Điền dấu phẩy vào đúng chỗ: Trong vườn có hoa hồng … hoa cúc … hoa lan.", choices: ["dấu phẩy sau “hồng” và “cúc”", "dấu phẩy sau “vườn”", "không cần dấu phẩy"], a: 0, explain: "Dấu phẩy ngăn cách các từ chỉ sự vật cùng loại: hoa hồng, hoa cúc, hoa lan." },
    { q: "Câu nào dùng dấu câu đúng?", choices: ["Bạn có thích đọc sách không.", "Bạn có thích đọc sách không?", "Bạn có thích đọc sách không!"], a: 1, explain: "Câu hỏi phải kết thúc bằng dấu chấm hỏi." },
    { q: "Câu nào viết đúng cả chữ hoa và dấu câu?", choices: ["hôm nay trời nắng đẹp.", "Hôm nay trời nắng đẹp", "Hôm nay trời nắng đẹp."], a: 2, explain: "Đầu câu viết hoa và cuối câu kể có dấu chấm." },
    { q: "Sắp xếp các từ thành câu đúng: em / bạn / chơi / với / thân", choices: ["Em chơi thân với bạn.", "Bạn em với chơi thân.", "Thân em chơi bạn với."], a: 0, explain: "Câu đúng là “Em chơi thân với bạn.”" },
    { q: "Sắp xếp các từ thành câu đúng: nước / sông / chảy / xuôi / dòng", choices: ["Chảy dòng sông xuôi nước.", "Dòng sông chảy xuôi.", "Xuôi dòng chảy sông nước."], a: 1, explain: "Dòng sông chảy xuôi." },
    { q: "Sắp xếp các từ thành câu đúng: bài / đọc / bạn / to / Lan", choices: ["Đọc to bài bạn Lan.", "Bài đọc bạn Lan to.", "Bạn Lan đọc bài to."], a: 2, explain: "Câu đúng là “Bạn Lan đọc bài to.”" },
    { q: "Sắp xếp các câu thành đoạn văn hợp lí: (1) Em rửa mặt, đánh răng. (2) Sáng nay, em thức dậy sớm. (3) Rồi em đi ăn sáng.", choices: ["(2) – (1) – (3)", "(1) – (2) – (3)", "(3) – (1) – (2)"], a: 0, explain: "Thức dậy trước, rồi rửa mặt đánh răng, sau đó ăn sáng." },
    { q: "Dấu gì đặt ở cuối câu “Bạn tên là gì” để thành câu hỏi? (gõ tên dấu)", answer: "dấu chấm hỏi", alts: ["chấm hỏi", "dau cham hoi", "?"], explain: "Câu hỏi kết thúc bằng dấu chấm hỏi (?)." },
    { q: "Câu “Ôi, đẹp quá” cần thêm dấu gì ở cuối câu? (gõ tên dấu)", answer: "dấu chấm than", alts: ["chấm than", "dau cham than", "!"], explain: "Câu bộc lộ cảm xúc kết thúc bằng dấu chấm than (!)." }
  ]);

  /* Từ đồng nghĩa, trái nghĩa */
  EXT.items("vi", 2, "tu-dong-nghia-trai-nghia", [
    { q: "Từ nào cùng nghĩa với “chăm chú”?", choices: ["tập trung", "lơ đãng", "vội vàng"], a: 0, explain: "“Chăm chú” và “tập trung” đều chỉ sự để hết tâm trí vào việc." },
    { q: "Từ nào cùng nghĩa với “má” (mẹ)?", choices: ["bố", "u", "anh"], a: 1, explain: "“Má” và “u” đều là cách gọi mẹ ở các vùng khác nhau." },
    { q: "Từ nào cùng nghĩa với “vui vẻ”?", choices: ["buồn bã", "tức giận", "phấn khởi"], a: 2, explain: "“Vui vẻ” và “phấn khởi” đều chỉ niềm vui." },
    { q: "Từ nào cùng nghĩa với “ngôi nhà”?", choices: ["căn nhà", "con đường", "cái sân"], a: 0, explain: "“Ngôi nhà” và “căn nhà” cùng nghĩa." },
    { q: "Từ nào cùng nghĩa với “bao la”?", choices: ["chật hẹp", "mênh mông", "nhỏ bé"], a: 1, explain: "“Bao la” và “mênh mông” đều chỉ nơi rộng lớn." },
    { q: "Cặp từ nào trái nghĩa nhau?", choices: ["vui – buồn", "mẹ – má", "thơm – ngát"], a: 0, explain: "“Vui” và “buồn” có nghĩa trái ngược nhau." },
    { q: "Từ nào trái nghĩa với “dài”?", choices: ["ngắn", "cao", "rộng"], a: 0, explain: "“Dài” trái nghĩa với “ngắn”." },
    { q: "Từ nào trái nghĩa với “yếu”?", choices: ["bé", "khỏe", "gầy"], a: 1, explain: "“Yếu” trái nghĩa với “khỏe”." },
    { q: "Từ nào trái nghĩa với “giàu”?", choices: ["nghèo", "sang", "đông"], a: 0, explain: "“Giàu” trái nghĩa với “nghèo”." },
    { q: "Từ nào trái nghĩa với “hẹp” trong câu “Con đường này rất hẹp.”?", choices: ["dài", "rộng", "sạch"], a: 1, explain: "“Hẹp” trái nghĩa với “rộng”." },
    { q: "Từ trái nghĩa với “trên” là gì? (gõ 1 từ)", answer: "dưới", alts: ["duoi"], explain: "“Trên” trái nghĩa với “dưới”." },
    { q: "Từ trái nghĩa với “thật thà” là gì? (gõ 1 từ)", answer: "dối trá", alts: ["gian dối", "dối", "gian"], explain: "“Thật thà” trái nghĩa với “dối trá”, “gian dối”." }
  ]);
