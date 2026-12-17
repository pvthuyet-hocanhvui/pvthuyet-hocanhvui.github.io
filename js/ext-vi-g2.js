/* Bổ sung dữ liệu Tiếng Việt lớp 2 (Kết nối tri thức với cuộc sống) */

/* Chính tả ch / tr */
EXT.items("vi", 2, "chinh-ta-ch-tr", [
  { q: "Mẹ đắp …ăn cho em bé ngủ. (ch / tr)", choices: ["tr", "ch"], a: 1, explain: "Viết là “chăn”.", say: "mẹ đắp chăn cho em bé ngủ", emoji: "🛏️" },
  { q: "Buổi …ưa, cả nhà nghỉ ngơi một lát. (ch / tr)", choices: ["ch", "tr"], a: 1, explain: "Viết là “trưa”.", say: "buổi trưa" },
  { q: "Con …uột nhắt chạy trốn chú mèo. (ch / tr)", choices: ["ch", "tr"], a: 0, explain: "Viết là “chuột”.", say: "con chuột", emoji: "🐭" },
  { q: "Chú khỉ …èo cây rất giỏi. (ch / tr)", choices: ["tr", "ch"], a: 0, explain: "Viết là “trèo”.", say: "trèo cây" },
  { q: "Lũy …e xanh bao quanh làng. (ch / tr)", choices: ["ch", "tr"], a: 1, explain: "Viết là “tre”.", say: "lũy tre" },
  { q: "Các bạn nhỏ …ốn tìm sau gốc cây. (ch / tr)", choices: ["ch", "tr"], a: 1, explain: "Viết là “trốn tìm”.", say: "trốn tìm" },
  { q: "Từ nào viết đúng chính tả?", choices: ["chung thực", "trung thực", "trung thức"], a: 1, explain: "Viết đúng là “trung thực”.", say: "trung thực" },
  { q: "Viết đúng cụm từ: …ang vở (ch / tr) (gõ cả cụm từ)", answer: "trang vở", alts: ["trang vo"], explain: "Viết là “trang vở”.", say: "trang vở" },
  { q: "Em mang một …ai nước đi học. (ch / tr)", choices: ["tr", "ch"], a: 1, explain: "Viết là “chai nước”.", say: "chai nước" },
  { q: "Buổi …iều, em đi học về. Điền vào chỗ trống (gõ 1 từ).", answer: "chiều", alts: ["buổi chiều", "chieu"], explain: "Viết là “chiều”.", say: "buổi chiều" },
  { q: "Cho bạn một nửa phần bánh gọi là …ia sẻ. Viết đúng từ (gõ cả từ).", answer: "chia sẻ", alts: ["chia se"], explain: "Viết là “chia sẻ”.", say: "chia sẻ" },
  { q: "Bác nông dân …ồng lúa trên cánh đồng. (ch / tr)", choices: ["tr", "ch"], a: 0, explain: "Viết là “trồng lúa”.", say: "trồng lúa", emoji: "🌾" }
]);

/* Chính tả s / x, l / n */
EXT.items("vi", 2, "chinh-ta-s-x-l-n", [
  { q: "Cô giáo …ửa bài cho cả lớp. (s / x)", choices: ["x", "s"], a: 1, explain: "Viết là “sửa bài”.", say: "cô giáo sửa bài" },
  { q: "Chim …áo hót líu lo trong vườn. (s / x)", choices: ["s", "x"], a: 0, explain: "Viết là “chim sáo”.", say: "chim sáo", emoji: "🐦" },
  { q: "Mẹ đồ …ôi nếp thơm dẻo. (s / x)", choices: ["s", "x"], a: 1, explain: "Viết là “xôi”.", say: "xôi nếp" },
  { q: "Con …ư tử là chúa sơn lâm. Viết đúng từ (gõ cả từ).", answer: "sư tử", alts: ["su tu"], explain: "Viết là “sư tử”.", say: "sư tử", emoji: "🦁" },
  { q: "Bố cầm chiếc …ẻng để xúc đất. (s / x)", choices: ["x", "s"], a: 0, explain: "Viết là “xẻng”.", say: "cái xẻng" },
  { q: "Quả …a chín mềm, vị ngọt thơm. (l / n)", choices: ["l", "n"], a: 1, explain: "Viết là “quả na”.", say: "quả na" },
  { q: "Chú …ính cứu hỏa dập tắt đám cháy. (l / n)", choices: ["n", "l"], a: 1, explain: "Viết là “lính cứu hỏa”.", say: "lính cứu hỏa", emoji: "🧑‍🚒" },
  { q: "Bé nằm ngủ ngon trong …ôi. (l / n)", choices: ["n", "l"], a: 0, explain: "Viết là “nôi”.", say: "bé nằm trong nôi" },
  { q: "Mặt trăng đang …ên cao. (l / n)", choices: ["n", "l"], a: 1, explain: "Viết là “lên”.", say: "mặt trăng lên cao", emoji: "🌙" },
  { q: "…ào …ạc là tiếng lá cây khi gió thổi. Viết đúng cả từ. (s / x)", answer: "xào xạc", alts: ["xao xac"], explain: "Viết là “xào xạc”.", say: "xào xạc" },
  { q: "Em …ắng nghe cô giảng bài. Điền từ viết đúng (l / n) (gõ 1 từ).", answer: "lắng", alts: ["lắng nghe", "lang"], explain: "Viết là “lắng nghe”.", say: "lắng nghe" },
  { q: "Từ nào viết đúng chính tả?", choices: ["lô nức", "nô nức"], a: 1, explain: "Viết đúng là “nô nức”.", say: "nô nức" }
]);

/* Chính tả d / gi / r, i / y, c / k / q, hỏi / ngã */
EXT.items("vi", 2, "chinh-ta-d-gi-r-i-y", [
  { q: "Mẹ dùng con …ao để cắt rau. (d / gi / r)", choices: ["r", "gi", "d"], a: 2, explain: "Viết là “con dao”.", say: "con dao" },
  { q: "Mưa rơi …ả rích suốt đêm. (d / gi / r)", choices: ["gi", "r", "d"], a: 1, explain: "Viết là “rả rích”.", say: "mưa rơi rả rích" },
  { q: "…ia đình em có bốn người. (d / gi / r)", choices: ["R", "Gi", "D"], a: 1, explain: "Viết là “Gia đình”.", say: "gia đình" },
  { q: "Em đến trạm … tế để khám bệnh. (i / y)", choices: ["i", "y"], a: 1, explain: "Viết là “trạm y tế”.", say: "trạm y tế" },
  { q: "Từ nào viết đúng chính tả?", choices: ["í nghĩa", "ý nghĩa"], a: 1, explain: "Viết đúng là “ý nghĩa”.", say: "ý nghĩa" },
  { q: "Bé thích ăn …uýt ngọt. (c / k / qu)", choices: ["c", "qu", "k"], a: 1, explain: "Viết là “quýt”.", say: "quả quýt", emoji: "🍊" },
  { q: "Em …ép các mảnh bìa thành bức tranh. (g / gh)", choices: ["g", "gh"], a: 1, explain: "Trước chữ “ê” ta viết “gh”: ghép.", say: "ghép tranh" },
  { q: "Cây tre … mình trong gió. (ng / ngh)", choices: ["ng", "ngh"], a: 1, explain: "Trước chữ “iê” ta viết “ngh”: nghiêng.", say: "nghiêng mình" },
  { q: "Đàn bò ăn cỏ trên … cỏ xanh. (bãi / bải)", choices: ["bải", "bãi"], a: 1, explain: "Viết là “bãi cỏ”.", say: "bãi cỏ" },
  { q: "Bạn Nam bị … đau chân. Điền từ viết đúng (ngã / ngả) (gõ 1 từ).", answer: "ngã", alts: ["bị ngã", "nga"], explain: "Viết là “bị ngã”, nghĩa là bị đổ xuống.", say: "bị ngã" },
  { q: "Bà … em nhớ giữ gìn sức khỏe. Điền từ viết đúng (d / gi / r) (gõ 1 từ).", answer: "dặn", alts: ["dan"], explain: "Viết là “dặn”.", say: "bà dặn em" },
  { q: "Bạn Lan rất … nhẫn khi làm bài. Điền từ viết đúng (c / k) (gõ 1 từ).", answer: "kiên", alts: ["kiên nhẫn", "kien"], explain: "Trước chữ “i” ta viết “k”: kiên nhẫn.", say: "kiên nhẫn" }
]);

/* Từ chỉ sự vật, hoạt động, đặc điểm */
EXT.items("vi", 2, "tu-chi-su-vat-hoat-dong-dac-diem", [
  { q: "Từ “chăm chỉ” chỉ gì?", choices: ["sự vật", "đặc điểm", "hoạt động"], a: 1, explain: "“Chăm chỉ” nói về tính cách của người.", say: "chăm chỉ" },
  { q: "Trong câu “Chim sâu bắt sâu trên lá.”, từ nào chỉ hoạt động?", choices: ["chim", "bắt", "lá"], a: 1, explain: "“Bắt” là việc chim sâu làm.", say: "chim sâu bắt sâu trên lá" },
  { q: "Trong câu “Bông hoa sen thơm ngát.”, từ nào chỉ đặc điểm?", choices: ["sen", "thơm ngát", "bông hoa"], a: 1, explain: "“Thơm ngát” nói về mùi hương của hoa sen.", say: "bông hoa sen thơm ngát", emoji: "🪷" },
  { q: "Đúng hay sai? “Chạy” là từ chỉ sự vật.", choices: ["Đúng", "Sai"], a: 1, explain: "“Chạy” là từ chỉ hoạt động." },
  { q: "Từ nào chỉ hoạt động của con chim?", choices: ["đỏ", "tổ", "bay"], a: 2, explain: "Chim có thể bay; “đỏ” chỉ màu, “tổ” là sự vật.", emoji: "🐦" },
  { q: "Từ nào chỉ đặc điểm của chiếc cặp sách?", choices: ["mở", "nhẹ", "đeo"], a: 1, explain: "“Nhẹ” nói về đặc điểm của chiếc cặp; “mở”, “đeo” là hoạt động." },
  { q: "Nhóm từ nào gồm toàn từ chỉ sự vật?", choices: ["đọc, viết, vẽ", "mây, mưa, gió", "xanh, đỏ, tím"], a: 1, explain: "Mây, mưa, gió đều là tên sự vật, hiện tượng." },
  { q: "Từ “nhảy dây” chỉ sự vật, hoạt động hay đặc điểm? (gõ 1–2 từ)", answer: "hoạt động", alts: ["hoat dong"], explain: "“Nhảy dây” là việc các bạn làm khi chơi." },
  { q: "Từ nào không cùng nhóm với các từ còn lại?", choices: ["thơm", "ngọt", "ăn", "chua"], a: 2, explain: "“Thơm, ngọt, chua” chỉ đặc điểm; “ăn” chỉ hoạt động." },
  { q: "Tìm từ chỉ hoạt động trong câu “Em bé đang ngủ.” (gõ 1 từ)", answer: "ngủ", alts: ["đang ngủ", "ngu"], explain: "“Ngủ” là hoạt động của em bé.", say: "em bé đang ngủ" },
  { q: "Tìm từ chỉ đặc điểm trong câu “Bầu trời xanh.” (gõ 1 từ)", answer: "xanh", alts: ["xanh xanh"], explain: "“Xanh” là màu sắc của bầu trời.", say: "bầu trời xanh" },
  { q: "Điền từ chỉ đặc điểm vào chỗ trống: Chiếc xe đạp của em màu …", choices: ["chạy", "đỏ", "bánh xe"], a: 1, explain: "“Đỏ” là từ chỉ màu sắc, tức là đặc điểm." }
]);

/* END */
