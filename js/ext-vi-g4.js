/* Bổ sung Tiếng Việt lớp 4 */

/* Chính tả */
EXT.items("vi", 4, "chinh-ta", [
  { q: "Từ chỉ việc cùng dùng chung với người khác: từ nào viết đúng chính tả?", choices: ["chia sẻ", "chia xẻ"], a: 0, explain: "Viết đúng là “chia sẻ” (dấu hỏi ở “sẻ”).", emoji: "🤝" },
  { q: "Chọn từ điền vào chỗ trống: “Bé … tay chào bà rồi chạy vào lớp.”", choices: ["vẫy", "vẩy"], a: 0, explain: "“vẫy tay” viết với dấu ngã." },
  { q: "Từ chỉ việc nói chuyện thân mật với nhau: từ nào viết đúng chính tả?", choices: ["chò truyện", "trò truyện", "trò chuyện"], a: 2, explain: "Viết đúng là “trò chuyện”: “trò” viết tr, “chuyện” viết ch." },
  { q: "Chọn từ điền vào chỗ trống: “Các chú công nhân đang … dựng ngôi nhà mới.”", choices: ["xây", "sây"], a: 0, explain: "“xây dựng” viết với x." },
  { q: "Trong ba từ sau, từ nào viết sai chính tả (x/s)?", choices: ["xung phong", "sung phong", "xinh đẹp"], a: 1, explain: "Phải viết “xung phong” (x).", emoji: "🚩" },
  { q: "Chọn từ điền vào chỗ trống: “Cô giáo ăn mặc rất … dị.”", choices: ["giản", "dản", "rản"], a: 0, explain: "“giản dị” viết với gi." },
  { q: "Chọn từ điền vào chỗ trống: “Căn phòng này rất … rãi.”", choices: ["rộng", "dộng"], a: 0, explain: "“rộng rãi” viết với r." },
  { q: "Chọn từ điền vào chỗ trống: “Bạn Nam … lực học tập để đạt điểm cao.”", choices: ["nỗ", "lỗ"], a: 0, explain: "“nỗ lực” viết với n và dấu ngã." },
  { q: "Từ chỉ việc suy nghĩ kĩ, nghĩ sâu: từ nào viết đúng chính tả?", choices: ["ngẩm nghỉ", "ngẫm nghỉ", "ngẫm nghĩ"], a: 2, explain: "Viết đúng là “ngẫm nghĩ”." },
  { q: "Từ chỉ sự khó nhọc, mệt nhọc khi làm việc: từ nào viết đúng chính tả?", choices: ["vất vả", "vất vã"], a: 0, explain: "Viết đúng là “vất vả” (dấu hỏi ở “vả”)." },
  { q: "Sửa lỗi chính tả trong cụm từ “xung quang”. (gõ cụm từ đúng)", answer: "xung quanh", alts: ["Xung quanh", "xung quanh em"], explain: "Phải viết “xung quanh”, cuối tiếng là “nh”." },
  { q: "Sửa lỗi chính tả trong cụm từ “sáng xủa”. (gõ cụm từ đúng)", answer: "sáng sủa", alts: ["Sáng sủa", "sang sua"], explain: "Từ láy đúng là “sáng sủa” (s – s)." }
]);

/* Danh từ, động từ, tính từ */
EXT.items("vi", 4, "danh-dong-tinh", [
  { q: "Trong cụm từ “một chiếc bàn”, từ nào là danh từ chỉ đơn vị?", choices: ["bàn", "một", "chiếc"], a: 2, explain: "“chiếc” là danh từ chỉ đơn vị, đứng trước danh từ “bàn”." },
  { q: "Từ “nhớ” trong câu “Em nhớ bà ngoại.” thuộc loại từ nào?", choices: ["động từ", "tính từ", "danh từ"], a: 0, explain: "“nhớ” chỉ trạng thái, hoạt động của tâm trí nên là động từ." },
  { q: "Dòng nào gồm toàn danh từ chỉ đồ vật?", choices: ["cuốn sách, cái bút, chiếc ghế", "chạy, nhảy, bơi", "tốt, đẹp, ngoan"], a: 0, explain: "Sách, bút, ghế đều là tên đồ vật.", emoji: "📚" },
  { q: "Đúng hay sai: “Hà Nội” là danh từ chung.", choices: ["Đúng", "Sai"], a: 1, explain: "“Hà Nội” là tên riêng của một địa danh nên là danh từ riêng." },
  { q: "Tìm động từ chỉ hoạt động trong câu: “Chim sẻ nhảy trên cành.” (gõ 1 từ)", answer: "nhảy", alts: ["Nhảy", "nhay"], explain: "“nhảy” chỉ hoạt động của chim sẻ." },
  { q: "Từ nào là tính từ chỉ màu sắc?", choices: ["xanh ngắt", "chạy nhảy", "cây xanh"], a: 0, explain: "“xanh ngắt” chỉ màu sắc của sự vật.", emoji: "🎨" },
  { q: "Dòng nào có một từ không phải động từ?", choices: ["ăn, uống, ngọt", "viết, đọc, nghe", "ngủ, bơi, chạy"], a: 0, explain: "“ngọt” chỉ đặc điểm nên là tính từ." },
  { q: "Từ “tình bạn” là danh từ chỉ gì?", choices: ["hiện tượng thiên nhiên", "đơn vị", "khái niệm"], a: 2, explain: "“tình bạn” là điều ta cảm nhận được, không nhìn thấy được." },
  { q: "Tìm từ chỉ đặc điểm trong câu: “Chú mèo con rất lười.” (gõ 1 từ)", answer: "lười", alts: ["rất lười", "Lười"], explain: "“lười” chỉ đặc điểm của chú mèo." },
  { q: "Trong câu “Mẹ em đang nấu cơm.”, từ nào là động từ?", choices: ["nấu", "mẹ", "cơm"], a: 0, explain: "“nấu” chỉ hoạt động của mẹ." },
  { q: "Điền động từ phù hợp: “Bạn Lan đang … bài toán trên bảng.”", choices: ["xanh", "giải", "nhỏ"], a: 1, explain: "“giải” chỉ hoạt động, có thể đứng sau “đang”." },
  { q: "Tìm danh từ riêng trong câu: “Bạn Mai sống ở thị trấn nhỏ.” (gõ 1 từ)", answer: "Mai", alts: ["mai", "Bạn Mai"], explain: "“Mai” là tên riêng của người nên viết hoa." }
]);

/* Từ đơn, từ phức, từ ghép, từ láy */
EXT.items("vi", 4, "tu-don-phuc-ghep-lay", [
  { q: "Trong ba từ sau, từ nào là từ láy?", choices: ["long lanh", "bàn ghế", "sách vở"], a: 0, explain: "“long lanh” có các tiếng lặp lại âm đầu và vần." },
  { q: "Trong ba từ sau, từ nào là từ ghép?", choices: ["thì thầm", "lao xao", "nhà cửa"], a: 2, explain: "“nhà cửa” gồm hai tiếng đều có nghĩa ghép lại." },
  { q: "Câu “Mẹ em là cô giáo.” có mấy từ?", choices: ["4 từ", "5 từ", "6 từ"], a: 0, explain: "Mẹ / em / là / cô giáo = 4 từ." },
  { q: "Từ phức là từ gồm:", choices: ["hai tiếng trở lên", "một tiếng"], a: 0, explain: "Từ đơn có một tiếng, từ phức có hai tiếng trở lên." },
  { q: "Đúng hay sai: “xe đạp” là từ láy vì có hai tiếng.", choices: ["Đúng", "Sai"], a: 1, explain: "“xe” và “đạp” đều có nghĩa, ghép lại thành từ ghép." },
  { q: "Chọn dòng chỉ gồm các từ láy:", choices: ["xinh xắn, rì rào, lặng lẽ", "cây cối, nhà cửa, róc rách", "bàn ghế, sách vở, quần áo"], a: 0, explain: "Xinh xắn, rì rào, lặng lẽ đều là từ láy." },
  { q: "Chọn dòng chỉ gồm các từ ghép:", choices: ["lấp lánh, long lanh, nhỏ nhắn", "lạnh lùng, bâng khuâng, nhẹ nhàng", "bạn bè, ông bà, đường phố"], a: 2, explain: "Bạn bè, ông bà, đường phố đều là từ ghép." },
  { q: "Điền tiếng để được từ láy: “thoang …” (gõ 1 tiếng)", answer: "thoảng", alts: ["thoang thoảng", "thoang"], explain: "“thoang thoảng” là từ láy chỉ mùi hương nhẹ." },
  { q: "Vì sao “đất nước” là từ ghép?", choices: ["Vì lặp lại âm đầu", "Vì chỉ có một tiếng", "Vì các tiếng đều có nghĩa và được ghép lại"], a: 2, explain: "“đất” và “nước” đều có nghĩa, ghép lại tạo thành từ ghép." },
  { q: "Từ láy nào gợi tả tiếng nước chảy?", choices: ["thì thào", "róc rách", "xôn xao"], a: 1, explain: "“róc rách” gợi tả tiếng nước chảy nhẹ." },
  { q: "“Quần áo” là từ đơn, từ ghép hay từ láy? (gõ 2 từ)", answer: "từ ghép", alts: ["Từ ghép", "tu ghep"], explain: "“quần” và “áo” đều có nghĩa nên “quần áo” là từ ghép." },
  { q: "Tìm từ láy trong câu: “Gió thổi nhè nhẹ.” (gõ 1 từ)", answer: "nhè nhẹ", alts: ["Nhè nhẹ", "nhe nhe"], explain: "“nhè nhẹ” có tiếng lặp lại âm đầu, là từ láy." }
]);

/* Từ đồng nghĩa, trái nghĩa, đồng âm */
EXT.items("vi", 4, "dong-nghia-trai-nghia", [
  { q: "Từ nào có nghĩa gần giống với “chăm chỉ”?", choices: ["siêng năng", "lười biếng", "vội vàng"], a: 0, explain: "“chăm chỉ” và “siêng năng” có nghĩa gần giống nhau." },
  { q: "Từ nào trái nghĩa với “rộng”?", choices: ["to", "dài", "hẹp"], a: 2, explain: "“rộng” và “hẹp” có nghĩa trái ngược nhau." },
  { q: "Trong các cặp từ sau, cặp nào có nghĩa trái ngược nhau?", choices: ["nhanh – chậm", "đẹp – xinh", "to – lớn"], a: 0, explain: "“nhanh” và “chậm” có nghĩa trái ngược nhau." },
  { q: "Trong các cặp từ sau, cặp nào có nghĩa giống nhau?", choices: ["siêng năng – chăm chỉ", "hiền – dữ", "trên – dưới"], a: 0, explain: "Siêng năng và chăm chỉ có nghĩa giống nhau." },
  { q: "Từ “đá” trong “đá bóng” và “đá” trong “con đường lát đá” là hai từ như thế nào?", choices: ["đồng âm", "đồng nghĩa", "trái nghĩa"], a: 0, explain: "Hai từ phát âm giống nhau nhưng nghĩa khác hẳn nhau nên là từ đồng âm.", emoji: "⚽" },
  { q: "Từ nào đồng nghĩa với “bao la”?", choices: ["chật hẹp", "nhỏ bé", "rộng lớn"], a: 2, explain: "“bao la” nghĩa là rộng lớn, mênh mông." },
  { q: "Gõ một từ trái nghĩa với “siêng năng”. (gõ 1–2 từ)", answer: "lười biếng", alts: ["lười", "lười nhác", "Lười biếng"], explain: "“siêng năng” trái nghĩa với “lười biếng”." },
  { q: "Gõ một từ trái nghĩa với “yếu”. (gõ 1 từ)", answer: "mạnh", alts: ["khỏe", "khoẻ", "Mạnh"], explain: "“yếu” trái nghĩa với “mạnh” hoặc “khỏe”." },
  { q: "Trong câu “Bạn Lan hát to còn bạn Mai hát nhỏ.”, cặp từ trái nghĩa là:", choices: ["Lan – Mai", "to – nhỏ", "hát – hát"], a: 1, explain: "“to” và “nhỏ” có nghĩa trái ngược nhau." },
  { q: "Câu nào dùng từ “bàn” với nghĩa là “thảo luận”?", choices: ["Em ngồi vào bàn học.", "Chiếc bàn này làm bằng gỗ.", "Cả nhà bàn chuyện đi du lịch."], a: 2, explain: "“bàn chuyện” nghĩa là cùng trao đổi, thảo luận." },
  { q: "Từ nào có nghĩa trái ngược với “dũng cảm”?", choices: ["hèn nhát", "mạnh mẽ", "cẩn thận"], a: 0, explain: "“dũng cảm” trái nghĩa với “hèn nhát”." },
  { q: "Gõ một từ đồng nghĩa với “mẹ” (cách gọi ở miền Nam). (gõ 1 từ)", answer: "má", alts: ["Má", "ma"], explain: "“má” là cách gọi mẹ ở một số vùng, đồng nghĩa với “mẹ”." }
]);

/* Các kiểu câu và dấu câu */
EXT.items("vi", 4, "kieu-cau-dau-cau", [
  { q: "Câu nào là câu hỏi?", choices: ["Bạn đã làm xong bài tập chưa?", "Hôm nay trời đẹp quá!", "Hãy giữ trật tự."], a: 0, explain: "Câu hỏi dùng để hỏi và kết thúc bằng dấu chấm hỏi." },
  { q: "Câu “Hãy giữ gìn vệ sinh lớp học!” thuộc kiểu câu nào?", choices: ["câu kể", "câu hỏi", "câu khiến"], a: 2, explain: "Câu có từ “hãy” nhằm yêu cầu, nhắc nhở là câu khiến." },
  { q: "Câu “Chà, bông hoa đẹp quá!” là kiểu câu nào?", choices: ["câu cảm", "câu kể", "câu hỏi"], a: 0, explain: "Câu bộc lộ cảm xúc ngạc nhiên, thích thú là câu cảm." },
  { q: "Cuối câu kể thường dùng dấu gì?", choices: ["dấu chấm", "dấu hai chấm", "dấu phẩy"], a: 0, explain: "Câu kể kết thúc bằng dấu chấm." },
  { q: "Cuối câu hỏi dùng dấu gì? (gõ tên dấu)", answer: "dấu chấm hỏi", alts: ["chấm hỏi", "Dấu chấm hỏi", "?"], explain: "Câu hỏi kết thúc bằng dấu chấm hỏi." },
  { q: "Trong câu “Mẹ dặn em: “Con nhớ đội mũ nhé!””, dấu hai chấm dùng để làm gì?", choices: ["kết thúc câu", "tách các từ cùng loại", "báo hiệu lời nói của người khác"], a: 2, explain: "Dấu hai chấm báo hiệu phần sau là lời nói trực tiếp." },
  { q: "Dấu ngoặc kép dùng để làm gì?", choices: ["Đánh dấu lời nói trực tiếp của nhân vật", "Kết thúc câu kể", "Ngăn cách chủ ngữ và vị ngữ"], a: 0, explain: "Dấu ngoặc kép dùng để đánh dấu lời nói trực tiếp hoặc từ ngữ được dùng đặc biệt." },
  { q: "Dấu gạch ngang ở đầu dòng trong đoạn đối thoại dùng để:", choices: ["kết thúc đoạn văn", "đánh dấu lời nói của nhân vật", "báo hiệu câu hỏi"], a: 1, explain: "Mỗi lời của nhân vật được ghi sau dấu gạch ngang ở đầu dòng." },
  { q: "Đúng hay sai: “Bạn có thích đọc sách không?” là câu khiến.", choices: ["Đúng", "Sai"], a: 1, explain: "Câu này dùng để hỏi nên là câu hỏi." },
  { q: "Cuối câu cảm thường dùng dấu gì? (gõ tên dấu)", answer: "dấu chấm than", alts: ["chấm than", "Dấu chấm than", "!"], explain: "Câu cảm thường kết thúc bằng dấu chấm than." },
  { q: "Câu “Mẹ ơi, con đói quá!” là câu gì? (gõ tên kiểu câu, ví dụ: câu kể)", answer: "câu cảm", alts: ["cảm", "Câu cảm", "cau cam"], explain: "Câu bộc lộ cảm xúc, có từ “quá” và dấu chấm than là câu cảm." },
  { q: "Trong ba câu sau, câu nào dùng để nhờ, đề nghị người khác làm việc?", choices: ["Bạn Lan đang quét lớp.", "Bạn có quét lớp không?", "Bạn quét giúp mình lớp học nhé."], a: 2, explain: "Câu nêu lời đề nghị, nhờ người khác làm việc là câu khiến." }
]);

/* Chủ ngữ và vị ngữ */
EXT.items("vi", 4, "chu-vi-ngu", [
  { q: "Chủ ngữ trong câu “Đàn chim sơn ca hót líu lo.” là:", choices: ["Đàn chim sơn ca", "hót líu lo", "líu lo"], a: 0, explain: "Chủ ngữ cho biết ai hoặc con gì: “Đàn chim sơn ca”." },
  { q: "Vị ngữ trong câu “Bông hoa hồng nở rực rỡ.” là:", choices: ["Bông hoa", "rực rỡ", "nở rực rỡ"], a: 2, explain: "Vị ngữ nói về hoạt động, đặc điểm của chủ ngữ: “nở rực rỡ”." },
  { q: "Câu nào thuộc kiểu câu Ai làm gì?", choices: ["Chú mèo rất lười.", "Chú mèo bắt chuột.", "Chú mèo là bạn của em."], a: 1, explain: "“bắt chuột” chỉ hoạt động nên là kiểu câu Ai làm gì?" },
  { q: "Câu “Bạn Hoa rất chăm chỉ.” thuộc kiểu câu nào?", choices: ["Ai thế nào?", "Ai làm gì?", "Ai là gì?"], a: 0, explain: "“rất chăm chỉ” nêu đặc điểm của Hoa nên là kiểu Ai thế nào?" },
  { q: "Câu “Cô Lan là giáo viên của em.” thuộc kiểu câu nào?", choices: ["Ai là gì?", "Ai thế nào?", "Ai làm gì?"], a: 0, explain: "Vị ngữ có từ “là”, giới thiệu về cô Lan nên là kiểu Ai là gì?" },
  { q: "Tìm chủ ngữ của câu: “Chú gà trống gáy vang.” (gõ cụm từ)", answer: "Chú gà trống", alts: ["chú gà trống", "gà trống"], explain: "Chủ ngữ trả lời câu hỏi “Con gì?”: Chú gà trống." },
  { q: "Tìm vị ngữ của câu: “Em bé ngủ ngon lành.” (gõ cụm từ)", answer: "ngủ ngon lành", alts: ["Ngủ ngon lành", "ngu ngon lanh"], explain: "Vị ngữ trả lời câu hỏi “Làm gì?”: ngủ ngon lành." },
  { q: "Chủ ngữ trả lời cho câu hỏi nào?", choices: ["Ai? Con gì? Cái gì?", "Làm gì?", "Thế nào?"], a: 0, explain: "Chủ ngữ nêu người, con vật hoặc sự vật được nói đến." },
  { q: "Trong kiểu câu Ai làm gì?, vị ngữ thường là:", choices: ["tên riêng", "động từ hoặc cụm động từ", "dấu câu"], a: 1, explain: "Vị ngữ chỉ hoạt động nên thường do động từ hoặc cụm động từ tạo thành." },
  { q: "Đúng hay sai: Trong câu “Bầu trời trong xanh.”, “trong xanh” là chủ ngữ.", choices: ["Đúng", "Sai"], a: 1, explain: "“Bầu trời” là chủ ngữ, “trong xanh” là vị ngữ." },
  { q: "Chọn vị ngữ thích hợp để hoàn thành câu: “Những chú ong …”", choices: ["sách vở của em", "ngày mai", "chăm chỉ hút mật"], a: 2, explain: "Vị ngữ phải nói về hoạt động của những chú ong." },
  { q: "Câu kể thường có hai bộ phận chính là chủ ngữ và …? (gõ 2 từ)", answer: "vị ngữ", alts: ["Vị ngữ", "vi ngu"], explain: "Hai bộ phận chính của câu là chủ ngữ và vị ngữ." }
]);

/* Trạng ngữ */
EXT.items("vi", 4, "trang-ngu", [
  { q: "Trạng ngữ trong câu “Sáng nay, em đến trường sớm.” là:", choices: ["Sáng nay", "em", "đến trường sớm"], a: 0, explain: "“Sáng nay” bổ sung ý nghĩa thời gian cho câu." },
  { q: "Trạng ngữ “Trong vườn,” trả lời cho câu hỏi nào?", choices: ["Khi nào?", "Vì sao?", "Ở đâu?"], a: 2, explain: "Trạng ngữ chỉ nơi chốn trả lời câu hỏi “Ở đâu?”." },
  { q: "Trạng ngữ “Vì trời mưa,” chỉ điều gì?", choices: ["thời gian", "nơi chốn", "nguyên nhân"], a: 2, explain: "“Vì trời mưa” cho biết nguyên nhân của sự việc." },
  { q: "Trạng ngữ “Để đạt điểm cao,” chỉ điều gì?", choices: ["mục đích", "nguyên nhân", "nơi chốn"], a: 0, explain: "“Để …” nêu mục đích của việc làm." },
  { q: "Câu nào có trạng ngữ chỉ nơi chốn?", choices: ["Sáng mai, bé đọc sách.", "Bé đang đọc sách rất chăm chỉ.", "Dưới gốc cây, bé đang ngồi đọc sách."], a: 2, explain: "“Dưới gốc cây” cho biết nơi diễn ra sự việc." },
  { q: "Tìm trạng ngữ chỉ thời gian: “Mỗi buổi chiều, ông em tưới cây.” (gõ cụm từ)", answer: "Mỗi buổi chiều", alts: ["mỗi buổi chiều", "Mỗi buổi chiều,"], explain: "“Mỗi buổi chiều” trả lời câu hỏi “Khi nào?”." },
  { q: "Khi trạng ngữ đứng ở đầu câu, sau nó thường có dấu gì?", choices: ["dấu chấm than", "dấu phẩy", "dấu hai chấm"], a: 1, explain: "Trạng ngữ đầu câu thường được ngăn cách với chủ ngữ bằng dấu phẩy." },
  { q: "Đúng hay sai: Trạng ngữ bổ sung ý nghĩa về thời gian, nơi chốn, nguyên nhân… cho câu.", choices: ["Đúng", "Sai"], a: 0, explain: "Đó là vai trò của trạng ngữ." },
  { q: "Câu “Hôm qua, lớp em đi tham quan.” có trạng ngữ chỉ gì? (gõ 2 từ)", answer: "thời gian", alts: ["chỉ thời gian", "Thời gian", "thoi gian"], explain: "“Hôm qua” cho biết thời gian." },
  { q: "Thêm trạng ngữ chỉ nơi chốn vào câu: “… đàn cá đang bơi lội.”", choices: ["Hôm qua,", "Vì đói,", "Dưới hồ,"], a: 2, explain: "“Dưới hồ” chỉ nơi chốn, hợp nghĩa với câu." },
  { q: "Trong câu “Nhờ chăm chỉ luyện tập, Nam đã bơi giỏi.”, trạng ngữ chỉ:", choices: ["nguyên nhân", "mục đích", "thời gian"], a: 0, explain: "“Nhờ chăm chỉ luyện tập” cho biết nguyên nhân dẫn đến kết quả." },
  { q: "Câu nào có trạng ngữ chỉ mục đích?", choices: ["Trên sân trường, em tập thể dục.", "Để giữ gìn sức khỏe, em tập thể dục mỗi sáng.", "Em tập thể dục vào buổi sáng."], a: 1, explain: "“Để giữ gìn sức khỏe” nêu mục đích của việc tập thể dục." }
]);

/* Mở rộng vốn từ theo chủ điểm */
EXT.items("vi", 4, "mo-rong-von-tu", [
  { q: "Từ nào nói về đức tính đáng quý của con người?", choices: ["trung thực", "ích kỉ", "lười biếng"], a: 0, explain: "“trung thực” là phẩm chất đáng quý." },
  { q: "Từ nào thuộc chủ điểm thiên nhiên?", choices: ["núi non", "bàn ghế", "bút mực"], a: 0, explain: "Núi non là cảnh vật của thiên nhiên.", emoji: "⛰️" },
  { q: "Từ nào chỉ điều tốt đẹp mà ta mong muốn đạt được trong tương lai?", choices: ["kỉ niệm", "bài học", "ước mơ"], a: 2, explain: "“ước mơ” là điều ta mong muốn thực hiện được." },
  { q: "Từ nào là tên một nghề?", choices: ["kĩ sư", "vui vẻ", "chạy nhảy"], a: 0, explain: "“kĩ sư” là tên một nghề." },
  { q: "Từ nào không cùng nhóm nghĩa với các từ còn lại?", choices: ["phát minh", "sáng chế", "lười nhác"], a: 2, explain: "Phát minh, sáng chế chỉ việc sáng tạo; “lười nhác” chỉ tính xấu." },
  { q: "Dòng nào gồm các việc làm bảo vệ môi trường?", choices: ["xả rác, chặt cây, đốt rừng", "trồng cây, nhặt rác, tiết kiệm nước", "đi chơi, ăn uống, ngủ nghỉ"], a: 1, explain: "Trồng cây, nhặt rác, tiết kiệm nước đều giúp bảo vệ môi trường.", emoji: "🌱" },
  { q: "Hành tinh chúng ta đang sống có tên là gì? (gõ 2 từ)", answer: "Trái Đất", alts: ["trái đất", "Trái đất", "trai dat"], explain: "Chúng ta sống trên hành tinh có tên là Trái Đất.", emoji: "🌍" },
  { q: "Gõ tên nghề dạy học sinh ở trường. (gõ 2 từ)", answer: "giáo viên", alts: ["Giáo viên", "thầy giáo", "cô giáo", "giao vien"], explain: "Người dạy học ở trường gọi là giáo viên." },
  { q: "Từ nào chỉ tình cảm gắn bó giữa những người thân trong gia đình?", choices: ["tò mò", "vội vã", "yêu thương"], a: 2, explain: "“yêu thương” là tình cảm gắn bó giữa người với người." },
  { q: "Từ “nhân hậu” có nghĩa là gì?", choices: ["hay giận dỗi", "thương người, đối xử tốt với mọi người", "làm việc rất nhanh"], a: 1, explain: "Người nhân hậu biết thương yêu và đối xử tốt với người khác." },
  { q: "Chọn từ điền vào chỗ trống: “Em luôn … ước mơ trở thành bác sĩ.”", choices: ["vứt bỏ", "phá hỏng", "ấp ủ"], a: 2, explain: "“ấp ủ” là giữ trong lòng, nuôi dưỡng ước mơ." },
  { q: "Gõ tên nghề cứu chữa người bệnh. (gõ 1–2 từ)", answer: "bác sĩ", alts: ["Bác sĩ", "bác sỹ", "thầy thuốc", "bac si"], explain: "Bác sĩ là người khám và chữa bệnh.", emoji: "🩺" }
]);

/* Thành ngữ, tục ngữ */
EXT.items("vi", 4, "thanh-ngu-tuc-ngu", [
  { q: "Câu “Uống nước nhớ nguồn” khuyên chúng ta điều gì?", choices: ["Chỉ nên uống nước sạch", "Biết ơn người đã tạo ra thành quả cho mình", "Đi tìm nguồn nước"], a: 1, explain: "Câu tục ngữ khuyên ta luôn biết ơn những người đi trước." },
  { q: "Câu tục ngữ nào nói về việc giúp đỡ người gặp khó khăn?", choices: ["Nước chảy đá mòn.", "Gần mực thì đen, gần đèn thì sáng.", "Lá lành đùm lá rách."], a: 2, explain: "“Lá lành đùm lá rách” là người khá giả giúp người khó khăn." },
  { q: "Thành ngữ “Có công mài sắt, có ngày nên kim” khuyên điều gì?", choices: ["Phải kiên trì thì sẽ thành công", "Nên mua kim may", "Sắt rất cứng"], a: 0, explain: "Chỉ cần kiên trì cố gắng thì việc khó cũng thành." },
  { q: "Điền từ còn thiếu: “Chị ngã em …” (gõ 1 từ)", answer: "nâng", alts: ["Nâng", "em nâng", "nang"], explain: "“Chị ngã em nâng” nói anh chị em thương yêu, giúp đỡ nhau." },
  { q: "Câu “Tốt gỗ hơn tốt nước sơn” muốn nói điều gì?", choices: ["Nên mua gỗ tốt", "Nên sơn lại đồ vật mới", "Phẩm chất bên trong quan trọng hơn vẻ bề ngoài"], a: 2, explain: "Giá trị thật nằm ở bên trong chứ không phải ở lớp bề ngoài." },
  { q: "Câu “Gần mực thì đen, gần đèn thì sáng” nói về điều gì?", choices: ["cách viết bằng mực", "cách thắp đèn", "môi trường, bạn bè ảnh hưởng đến con người"], a: 2, explain: "Sống gần người tốt, ta sẽ tốt hơn; gần người xấu, ta dễ bị ảnh hưởng xấu." },
  { q: "Thành ngữ nào nói về sự rất nhanh?", choices: ["Chậm như rùa", "Nhanh như cắt", "Hiền như đất"], a: 1, explain: "“Nhanh như cắt” so sánh với chim cắt bay rất nhanh." },
  { q: "Câu nào nói về tinh thần đoàn kết?", choices: ["Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao.", "Ăn cháo đá bát.", "Nước đổ lá khoai."], a: 0, explain: "Nhiều người chung sức sẽ làm nên việc lớn." },
  { q: "Điền từ còn thiếu: “Đi một ngày đàng, học một … khôn.” (gõ 1 từ)", answer: "sàng", alts: ["Sàng", "sang"], explain: "Câu tục ngữ khuyên ta đi nhiều, trải nghiệm nhiều thì hiểu biết thêm." },
  { q: "Thành ngữ “Ăn cháo đá bát” phê phán thói xấu nào?", choices: ["lười biếng", "vô ơn, bội bạc", "nói dối"], a: 1, explain: "Người được giúp đỡ xong lại quay lưng, quên ơn là người vô ơn." },
  { q: "Bạn em bị ốm nghỉ học, em chép bài và giảng lại giúp bạn. Việc làm đó hợp với câu nào?", choices: ["Ăn cháo đá bát.", "Nước đổ lá khoai.", "Lá lành đùm lá rách."], a: 2, explain: "Em đã giúp đỡ bạn đang gặp khó khăn." },
  { q: "Điền từ còn thiếu: “Nước chảy đá …” (gõ 1 từ)", answer: "mòn", alts: ["Mòn", "mon"], explain: "“Nước chảy đá mòn” nói kiên trì lâu ngày sẽ đạt được kết quả." }
]);

/* Biện pháp tu từ: so sánh, nhân hóa */
EXT.items("vi", 4, "bien-phap-tu-tu", [
  { q: "Câu nào có hình ảnh so sánh?", choices: ["Mặt trời mọc ở phía đông.", "Mặt trời đỏ như quả cầu lửa.", "Mặt trời chiếu nắng suốt ngày."], a: 1, explain: "“đỏ như quả cầu lửa” so sánh mặt trời với quả cầu lửa." },
  { q: "Trong câu “Trăng tròn như chiếc đĩa bạc.”, sự vật nào được dùng để so sánh với trăng?", choices: ["tròn", "chiếc đĩa bạc", "trăng"], a: 1, explain: "Trăng được so sánh với “chiếc đĩa bạc”." },
  { q: "Tìm từ chỉ sự so sánh trong câu: “Bàn tay mẹ mềm như bông.” (gõ 1 từ)", answer: "như", alts: ["Như"], explain: "Từ “như” nối hai sự vật được so sánh." },
  { q: "Câu nào có sử dụng nhân hóa?", choices: ["Gió thổi mạnh làm đổ cây.", "Gió thổi từ phương nam.", "Chú gió đang nhảy múa trên cánh đồng."], a: 2, explain: "Gió được tả như người biết “nhảy múa”." },
  { q: "Trong câu “Cây bàng cúi đầu chào các bạn học sinh.”, từ ngữ nào cho thấy cây bàng được nhân hóa?", choices: ["cây bàng", "học sinh", "cúi đầu chào"], a: 2, explain: "“cúi đầu chào” là hoạt động của người, được dùng để tả cây." },
  { q: "Nhân hóa là biện pháp như thế nào?", choices: ["So sánh hai sự vật giống nhau", "Dùng từ ngữ trái nghĩa với nhau", "Gọi hoặc tả đồ vật, cây cối, con vật bằng từ ngữ vốn dùng cho người"], a: 2, explain: "Nhờ nhân hóa, sự vật trở nên gần gũi, sinh động như con người." },
  { q: "Hai sự vật được so sánh với nhau phải có đặc điểm nào?", choices: ["có nét giống nhau", "hoàn toàn khác nhau", "cùng một tên gọi"], a: 0, explain: "So sánh dựa trên điểm giống nhau giữa hai sự vật." },
  { q: "Điền từ so sánh còn thiếu: “Con đường uốn lượn … một dải lụa.” (gõ 1 từ)", answer: "như", alts: ["Như", "tựa", "giống như", "tựa như"], explain: "“như” nối con đường với dải lụa trong phép so sánh." },
  { q: "Câu nào KHÔNG có biện pháp so sánh?", choices: ["Em bé khóc to như còi tàu.", "Mẹ hiền như cô tiên.", "Em bé khóc rất to."], a: 2, explain: "Câu này chỉ nêu đặc điểm “rất to”, không so sánh với sự vật nào." },
  { q: "Trong câu “Những chú ve sầu hát vang cả khu vườn.”, tác giả dùng biện pháp nào?", choices: ["so sánh", "nhân hóa", "không dùng biện pháp nào"], a: 1, explain: "Ve sầu được tả bằng hoạt động “hát” vốn là của người." },
  { q: "Câu “Dòng sông là một dải lụa mềm mại.” so sánh dòng sông với gì? (gõ 2 từ)", answer: "dải lụa", alts: ["một dải lụa", "Dải lụa", "dai lua"], explain: "Dòng sông được so sánh với “dải lụa”." },
  { q: "Tác dụng của nhân hóa trong câu “Bác chuối già đứng lặng nhìn mưa rơi.” là gì?", choices: ["Chỉ thời gian xảy ra sự việc", "Làm câu dài hơn", "Làm cây chuối trở nên gần gũi, sinh động như con người"], a: 2, explain: "Cây chuối được gọi là “bác” và biết “nhìn” như người." }
]);

/* Từ đa nghĩa và từ đồng âm */
EXT.items("vi", 4, "da-nghia-dong-am", [
  { q: "Từ “chân” trong “chân bàn” và trong “chân em” là:", choices: ["từ đa nghĩa", "từ trái nghĩa", "từ đồng âm"], a: 0, explain: "Các nghĩa của “chân” có mối liên hệ với nhau (bộ phận để đỡ) nên là từ đa nghĩa." },
  { q: "Từ “đường” trong “đường đi” và “đường ăn” là:", choices: ["từ đa nghĩa", "từ đồng âm"], a: 1, explain: "Hai từ phát âm giống nhau nhưng nghĩa không liên quan nên là từ đồng âm." },
  { q: "Trong các câu sau, từ “mắt” ở câu nào được dùng với nghĩa chuyển?", choices: ["Bé nhắm mắt ngủ.", "Mắt em bị cận.", "Quả na đã mở mắt."], a: 2, explain: "“mắt na” gọi theo hình dạng giống mắt người nên là nghĩa chuyển." },
  { q: "Câu nào dùng từ “câu” để chỉ một đơn vị của lời nói, văn bản?", choices: ["Ông đi câu cá ở hồ.", "Em đặt một câu văn hay."], a: 1, explain: "“câu văn” là đơn vị của văn bản; “câu cá” là hoạt động khác." },
  { q: "Từ “ba” trong “ba em đi làm” và “ba quả cam” là:", choices: ["từ đồng âm", "từ đa nghĩa"], a: 0, explain: "“ba” (cha) và “ba” (số 3) có nghĩa không liên quan nên là từ đồng âm." },
  { q: "Từ “bàn” trong “cái bàn” và “bàn bạc” là từ đồng âm hay đa nghĩa? (gõ 2 từ)", answer: "đồng âm", alts: ["Đồng âm", "từ đồng âm", "dong am"], explain: "Hai từ giống nhau về âm nhưng nghĩa khác hẳn nhau." },
  { q: "Câu nào dùng từ “đầu” với nghĩa gốc (bộ phận cơ thể)?", choices: ["Đầu làng có một cây đa lớn.", "Em đội mũ lên đầu.", "Bạn Nam đứng đầu hàng."], a: 1, explain: "“đầu” ở câu này chỉ bộ phận trên cơ thể người." },
  { q: "Từ “răng” trong “răng lược” được dùng theo nghĩa nào?", choices: ["nghĩa chuyển", "nghĩa gốc"], a: 0, explain: "Các răng của lược giống như răng người nên là nghĩa chuyển." },
  { q: "Bộ phận cơ thể nào còn dùng để gọi phần đỡ của cái bàn, cái ghế? (gõ 1 từ)", answer: "chân", alts: ["Chân", "chan"], explain: "“chân bàn”, “chân ghế” là nghĩa chuyển của từ “chân”." },
  { q: "Từ “kiến” trong “con kiến” và “kiến thức” là:", choices: ["từ đa nghĩa", "từ đồng âm"], a: 1, explain: "Hai từ phát âm giống nhau nhưng nghĩa không liên quan nên là từ đồng âm." },
  { q: "Từ đa nghĩa khác từ đồng âm ở điểm nào?", choices: ["Từ đồng âm luôn viết khác nhau", "Từ đa nghĩa chỉ có một nghĩa", "Các nghĩa của từ đa nghĩa có mối liên hệ với nhau"], a: 2, explain: "Nghĩa của từ đa nghĩa có liên hệ, còn nghĩa của từ đồng âm không liên quan." },
  { q: "Từ “cổ” trong “cổ chai” được dùng theo nghĩa nào?", choices: ["nghĩa chuyển", "nghĩa gốc"], a: 0, explain: "Phần hẹp của chai giống cái cổ người nên là nghĩa chuyển." }
]);

/* Câu nhiều vị ngữ, mở rộng câu */
EXT.items("vi", 4, "cau-nhieu-vi-ngu", [
  { q: "Câu nào có hai vị ngữ?", choices: ["Bé ăn cơm rồi đi học.", "Bé rất xinh.", "Hoa nở."], a: 0, explain: "“ăn cơm” và “đi học” là hai vị ngữ cùng nói về “Bé”." },
  { q: "Câu “Mẹ em đi chợ, nấu cơm và giặt quần áo.” có mấy vị ngữ?", choices: ["2 vị ngữ", "3 vị ngữ", "4 vị ngữ"], a: 1, explain: "Ba vị ngữ: đi chợ / nấu cơm / giặt quần áo." },
  { q: "Câu “Chú mèo nhảy lên bàn, rồi nằm ngủ.” có mấy vị ngữ? (gõ số)", answer: "2", alts: ["hai", "2 vị ngữ"], explain: "Hai vị ngữ: nhảy lên bàn / nằm ngủ." },
  { q: "Câu nào mở rộng câu “Chim hót.” bằng trạng ngữ chỉ nơi chốn?", choices: ["Chim hót lúc sáng sớm.", "Chim hót mãi.", "Trên cành cây, chim hót."], a: 2, explain: "“Trên cành cây” cho biết nơi chim hót." },
  { q: "Câu nào có chủ ngữ được mở rộng?", choices: ["Chú chó chạy ra cổng.", "Chú chó lông vàng của nhà em chạy ra cổng.", "Chạy ra cổng."], a: 1, explain: "Chủ ngữ “Chú chó lông vàng của nhà em” đã được thêm từ ngữ bổ sung." },
  { q: "Chọn vị ngữ thứ hai để câu có hai vị ngữ: “Bạn Nam đến lớp, …”", choices: ["ngày mai", "hoa hồng", "lấy sách ra đọc"], a: 2, explain: "“lấy sách ra đọc” là hoạt động tiếp theo của Nam." },
  { q: "Các vị ngữ trong câu nhiều vị ngữ thường được nối với nhau bằng:", choices: ["dấu chấm hỏi", "dấu phẩy hoặc từ nối như “và”, “rồi”", "dấu hai chấm"], a: 1, explain: "Các vị ngữ ngăn cách bằng dấu phẩy hoặc nối bằng từ “và”, “rồi”." },
  { q: "Đúng hay sai: Câu “Lan hát và múa rất đẹp.” có hai vị ngữ.", choices: ["Đúng", "Sai"], a: 0, explain: "“hát” và “múa rất đẹp” là hai vị ngữ của chủ ngữ “Lan”." },
  { q: "Tìm chủ ngữ của câu: “Những chú chim sâu nhỏ xíu nhảy tanh tách trên cành.” (gõ cụm từ)", answer: "Những chú chim sâu nhỏ xíu", alts: ["những chú chim sâu nhỏ xíu", "Những chú chim sâu", "những chú chim sâu"], explain: "Chủ ngữ trả lời câu hỏi “Con gì?”." },
  { q: "Câu nào mở rộng bằng trạng ngữ chỉ thời gian?", choices: ["Bé tưới hoa trong vườn.", "Sáng nay, bé tưới hoa.", "Bé tưới hoa vì hoa khát."], a: 1, explain: "“Sáng nay” chỉ thời gian." },
  { q: "Trong câu “Bố em đi làm về, rửa tay rồi cùng mẹ nấu cơm.”, vị ngữ thứ hai là:", choices: ["cùng mẹ nấu cơm", "Bố em", "rửa tay"], a: 2, explain: "Các vị ngữ lần lượt là: đi làm về / rửa tay / cùng mẹ nấu cơm." },
  { q: "Từ nào thường dùng để nối hai vị ngữ chỉ hai việc làm liên tiếp?", choices: ["tuy", "rồi", "bởi"], a: 1, explain: "“rồi” nối các việc xảy ra nối tiếp nhau." }
]);

/* Thành ngữ, tục ngữ, ca dao (nghĩa và tình huống) */
EXT.items("vi", 4, "thanh-ngu-ca-dao", [
  { q: "Câu ca dao “Công cha như núi Thái Sơn, / Nghĩa mẹ như nước trong nguồn chảy ra.” nói về điều gì?", choices: ["công ơn to lớn của cha mẹ", "vẻ đẹp của núi non", "sức mạnh của dòng nước"], a: 0, explain: "Công ơn cha mẹ được ví như núi cao, nước nguồn." },
  { q: "Câu “Bầu ơi thương lấy bí cùng, / Tuy rằng khác giống nhưng chung một giàn.” khuyên điều gì?", choices: ["Nên trồng bầu và bí cùng giàn", "Nên chọn giống tốt", "Mọi người cùng chung một cộng đồng nên thương yêu, đùm bọc nhau"], a: 2, explain: "Bầu, bí tuy khác giống nhưng cùng một giàn, như người trong một nước." },
  { q: "Thành ngữ “Ếch ngồi đáy giếng” nói về người như thế nào?", choices: ["hiểu biết hạn hẹp mà tự cho là giỏi", "rất thích bơi lội", "sống tiết kiệm"], a: 0, explain: "Ếch ở đáy giếng chỉ thấy bầu trời bằng cái vung." },
  { q: "Bạn Nam chỉ ngồi chơi, không chịu học mà mong được điểm cao. Câu nào phù hợp với bạn?", choices: ["Có chí thì nên.", "Chân cứng đá mềm.", "Há miệng chờ sung."], a: 2, explain: "“Há miệng chờ sung” chỉ người lười, chỉ chờ may mắn tự đến." },
  { q: "Câu “Lời chào cao hơn mâm cỗ” nói về điều gì?", choices: ["Mâm cỗ phải đặt trên cao", "Nên chào bằng giọng thật to", "Lời chào lễ phép rất có giá trị"], a: 2, explain: "Biết chào hỏi lễ phép còn quý hơn cả mâm cỗ." },
  { q: "Điền từ còn thiếu: “Thương người như thể thương …” (gõ 1 từ)", answer: "thân", alts: ["Thân", "thân mình", "than"], explain: "Câu tục ngữ khuyên ta thương người như thương chính bản thân mình." },
  { q: "Câu “Gieo gió gặt bão” có nghĩa gì?", choices: ["Làm ruộng vào mùa gió", "Làm điều xấu sẽ phải chịu hậu quả nặng nề", "Gió làm bão tan"], a: 1, explain: "Gieo gió (việc nhỏ, xấu) thì gặt bão (hậu quả lớn)." },
  { q: "Thành ngữ “Nước đến chân mới nhảy” phê phán điều gì?", choices: ["Không chuẩn bị trước, đến sát lúc mới vội vàng", "Nhảy múa quá nhiều", "Sợ nước"], a: 0, explain: "Nước đến chân mới nhảy là chậm chạp, không biết lo trước." },
  { q: "Điền từ còn thiếu: “Không thầy đố mày làm …” (gõ 1 từ)", answer: "nên", alts: ["Nên", "nen"], explain: "Câu tục ngữ đề cao công lao của thầy cô." },
  { q: "Câu “Tiên học lễ, hậu học văn” nhấn mạnh điều gì?", choices: ["Học văn trước, học lễ sau", "Chỉ cần học lễ phép", "Học cách cư xử, đạo đức trước rồi mới học kiến thức"], a: 2, explain: "“lễ” là cách cư xử, đạo đức; “văn” là kiến thức." },
  { q: "Câu nào nói về ý chí vượt khó?", choices: ["Ăn cháo đá bát.", "Chân cứng đá mềm.", "Há miệng chờ sung."], a: 1, explain: "Chân cứng đá mềm: có ý chí kiên cường thì vượt qua được khó khăn." },
  { q: "Câu “Một điều nhịn, chín điều lành” khuyên em điều gì?", choices: ["Nên ăn nhiều điều lành", "Không nói chuyện với ai", "Biết nhường nhịn để tránh xích mích, mọi chuyện sẽ tốt đẹp"], a: 2, explain: "Nhường nhịn giúp tránh cãi vã và giữ hòa khí." }
]);

/* Đọc hiểu */
EXT.passages("vi", 4, "doc-hieu", [
  { title: "Bạn mới của lớp em", text: "Đầu năm học, lớp em có thêm một bạn mới tên là Phúc. Phúc chuyển từ vùng núi về, nói giọng hơi khác và rất nhút nhát. Giờ ra chơi, bạn thường ngồi một mình dưới gốc cây, lặng lẽ nhìn mọi người nô đùa. Thấy vậy, cô giáo gọi lớp trưởng Hoa lại và nhờ bạn giúp đỡ Phúc. Hoa liền rủ Phúc cùng chơi nhảy dây với các bạn. Lúc đầu Phúc còn ngượng ngùng, nhưng rồi bạn cũng bật cười thật tươi. Hôm sau, Phúc mang đến lớp một chiếc sáo trúc tự làm và thổi một bản nhạc êm ái. Cả lớp lắng nghe, ai cũng trầm trồ khen ngợi. Từ đó, Phúc không còn ngồi một mình nữa mà có thật nhiều bạn. Em nhận ra rằng chỉ cần một lời rủ rê chân thành, ta đã có thể mang lại niềm vui cho người khác.", qs: [
    { q: "Vì sao giờ ra chơi Phúc thường ngồi một mình?", choices: ["vì Phúc bị ốm", "vì Phúc nhút nhát, chưa quen bạn mới", "vì Phúc không thích chơi"], a: 1, explain: "Phúc mới chuyển về và rất nhút nhát nên chưa dám chơi cùng các bạn." },
    { q: "Ai đã rủ Phúc cùng chơi nhảy dây? (gõ 1 tên)", answer: "Hoa", alts: ["hoa", "lớp trưởng Hoa", "bạn Hoa"], explain: "Lớp trưởng Hoa rủ Phúc cùng chơi nhảy dây." },
    { q: "Từ “trầm trồ” trong bài có nghĩa là gì?", choices: ["chê bai", "im lặng", "tỏ ý thán phục, khen ngợi"], a: 2, explain: "Cả lớp nghe sáo hay nên trầm trồ khen ngợi." },
    { q: "Em rút ra bài học gì từ câu chuyện?", choices: ["Nên ngồi một mình dưới gốc cây", "Một lời rủ rê chân thành có thể mang lại niềm vui cho người khác", "Mọi người đều phải biết thổi sáo"], a: 1, explain: "Câu cuối bài nêu rõ bài học này." }
  ]},
  { title: "Chợ hoa ngày Tết", text: "Cứ đến gần Tết, chợ hoa trên phố em lại nhộn nhịp hẳn lên. Từ sáng sớm, những chiếc xe chở đầy hoa đã tấp nập đổ về. Hoa đào hồng thắm, cành mai vàng rực, những chậu quất sai trĩu quả nằm xen kẽ nhau như một bức tranh nhiều màu. Người bán hàng vui vẻ mời chào, người mua thì chăm chú ngắm nghía, chọn từng cành hoa. Mẹ dắt em đi dạo giữa chợ, em cứ thấy hương hoa thoang thoảng bên mũi. Em chỉ vào một chậu cúc vàng và nói: “Mẹ ơi, mình mua chậu này về chưng nhé!” Mẹ gật đầu rồi trả tiền cho bác bán hàng. Em ôm chậu hoa trên tay, bước chân thấy nhẹ tênh. Về đến nhà, chậu cúc được đặt giữa phòng khách, sáng bừng cả căn phòng. Em háo hức chờ Tết đến.", qs: [
    { q: "Chợ hoa nhộn nhịp hẳn lên vào dịp nào?", choices: ["đầu năm học", "gần Tết", "Rằm tháng Tám"], a: 1, explain: "Câu đầu: “Cứ đến gần Tết, chợ hoa … nhộn nhịp hẳn lên”." },
    { q: "Em đã chọn mua loại hoa nào? (gõ 1–2 từ)", answer: "hoa cúc", alts: ["cúc", "chậu cúc", "cúc vàng", "hoa cúc vàng"], explain: "Em chỉ vào chậu cúc vàng và xin mẹ mua." },
    { q: "Từ nào gần nghĩa với từ “nhộn nhịp”?", choices: ["vắng vẻ", "yên tĩnh", "tấp nập"], a: 2, explain: "“nhộn nhịp” và “tấp nập” đều chỉ nơi đông người, sôi động." },
    { q: "Đoạn văn chủ yếu nói về điều gì?", choices: ["Cách trồng hoa đào", "Cảnh chợ hoa nhộn nhịp và niềm háo hức đón Tết của em", "Cách nấu bánh chưng ngày Tết"], a: 1, explain: "Bài tả chợ hoa và niềm mong chờ Tết của em." }
  ]},
  { title: "Buổi trồng cây của lớp em", text: "Sáng thứ bảy, cả lớp em tham gia buổi trồng cây ở khu đất trống sau trường. Cô giáo chia lớp thành bốn tổ, mỗi tổ nhận mười cây xoài con. Các bạn nam đào hố, các bạn nữ mang cây và nước đến. Em và Nam phụ trách đặt cây xuống hố rồi lấp đất thật chặt. Mồ hôi lấm tấm trên trán nhưng ai cũng cười nói rôm rả. Khi trồng xong, cô giáo dặn: “Cây còn nhỏ, các em nhớ tưới nước và nhắc nhau đừng giẫm lên nhé!” Chúng em cắm biển tên từng tổ bên cạnh cây của mình. Đứng ngắm hàng cây non xanh mướt, em thấy tự hào vô cùng. Em mong rằng vài năm nữa, những cây xoài này sẽ cho bóng mát và quả ngọt. Em tin việc làm hôm nay sẽ có ích cho nhiều thế hệ học sinh sau.", qs: [
    { q: "Mỗi tổ nhận bao nhiêu cây xoài con? (gõ số)", answer: "10", alts: ["mười", "10 cây", "mười cây"], explain: "“mỗi tổ nhận mười cây xoài con”." },
    { q: "Trong buổi trồng cây, các bạn nữ làm việc gì?", choices: ["đào hố", "chia tổ", "mang cây và nước đến"], a: 2, explain: "“các bạn nữ mang cây và nước đến”." },
    { q: "Từ “rôm rả” trong bài có nghĩa là gì?", choices: ["buồn bã", "sôi nổi, vui vẻ", "im lặng"], a: 1, explain: "Mọi người vừa làm vừa cười nói vui vẻ, sôi nổi." },
    { q: "Vì sao em thấy tự hào khi ngắm hàng cây non?", choices: ["vì đã góp sức trồng hàng cây có ích", "vì được nghỉ học", "vì được điểm cao"], a: 0, explain: "Hàng cây do chính các bạn trồng sẽ cho bóng mát và quả ngọt." }
  ]}
]);

/* Đọc hiểu nâng cao */
EXT.passages("vi", 4, "doc-hieu-nang-cao", [
  { title: "Chiếc bình nứt", text: "Một người gánh nước có hai chiếc bình lớn treo ở hai đầu đòn gánh. Chiếc bình bên trái nguyên vẹn, còn chiếc bình bên phải bị nứt một đường nhỏ. Mỗi lần gánh nước từ suối về nhà, bình lành luôn đầy ắp, còn bình nứt chỉ còn lại một nửa nước. Suốt hai năm trời, ngày nào cũng vậy. Chiếc bình lành tự hào vì hoàn thành tốt nhiệm vụ, còn chiếc bình nứt thì xấu hổ và buồn bã. Một hôm, nó nói với người gánh nước: “Tôi xin lỗi vì mỗi ngày tôi làm rơi mất nửa số nước của bác.” Người gánh nước mỉm cười, bảo: “Bình hãy nhìn xuống con đường ta đi. Bên phía của bình có rất nhiều hoa dại, còn bên kia thì không.” Hóa ra từ lâu, ông đã gieo hạt hoa dọc phía bình nứt. Nhờ những giọt nước rơi rớt mỗi ngày, hoa nở rộ và đường về nhà luôn rực rỡ. Ông nói thêm: “Nếu bình không có vết nứt, ta đã chẳng có những bông hoa đẹp này.” Từ hôm ấy, chiếc bình nứt không còn buồn nữa.", qs: [
    { q: "Vì sao bình nứt chỉ còn nửa bình nước khi về tới nhà?", choices: ["vì người gánh nước uống bớt", "vì nước rỉ ra qua vết nứt dọc đường", "vì con suối đã cạn"], a: 1, explain: "Bình bị nứt nên nước rơi rớt trên đường đi." },
    { q: "Từ nào trong bài trái nghĩa với từ “nguyên vẹn”?", choices: ["đầy ắp", "rực rỡ", "bị nứt"], a: 2, explain: "“nguyên vẹn” là lành lặn, trái nghĩa với “bị nứt”." },
    { q: "Vì sao người gánh nước gieo hạt hoa dọc phía bình nứt?", choices: ["vì bên kia đất xấu", "vì ông biết nước rơi rớt sẽ tưới cho hoa", "vì ông không thích bình nứt"], a: 1, explain: "Ông tận dụng những giọt nước rơi để tưới hoa mỗi ngày." },
    { q: "Câu chuyện muốn nhắn nhủ điều gì?", choices: ["Mỗi người đều có giá trị riêng, ngay cả điểm yếu cũng có thể đem lại điều tốt đẹp", "Phải vứt bỏ những đồ vật bị hỏng", "Chỉ nên làm việc một mình"], a: 0, explain: "Vết nứt của chiếc bình lại giúp những bông hoa nở rộ." }
  ]},
  { title: "Giấc ngủ – người bạn thầm lặng", text: "Nhiều bạn nhỏ thường ngủ muộn vì mải xem tivi hay chơi trò chơi. Thế nhưng, giấc ngủ lại là người bạn thầm lặng giúp cơ thể chúng ta khỏe mạnh. Khi ngủ, các cơ được nghỉ ngơi, còn não thì sắp xếp lại những điều đã học trong ngày. Vì thế, sau một đêm ngủ ngon, bạn sẽ thấy đầu óc minh mẫn và dễ nhớ bài hơn. Trẻ em còn lớn nhanh hơn nhờ ngủ đủ giấc. Ngược lại, nếu thường xuyên thức khuya, bạn sẽ hay ngáp ngủ trong lớp, dễ cáu gắt và khó tập trung. Để có giấc ngủ tốt, em nên đi ngủ đúng giờ và tắt các thiết bị điện tử trước khi lên giường. Phòng ngủ cũng cần thoáng mát và yên tĩnh. Một cốc sữa ấm hoặc vài trang truyện nhẹ nhàng cũng giúp em dễ vào giấc hơn. Hãy yêu quý giấc ngủ như yêu quý chính sức khỏe của mình.", qs: [
    { q: "Theo bài, khi ngủ, não của chúng ta làm gì?", choices: ["ngừng hoạt động hoàn toàn", "sắp xếp lại những điều đã học trong ngày", "tiếp tục làm bài tập"], a: 1, explain: "Bài viết: “não thì sắp xếp lại những điều đã học trong ngày”." },
    { q: "Theo bài, trước khi lên giường em nên tắt những thứ gì? (gõ 3 từ)", answer: "thiết bị điện tử", alts: ["các thiết bị điện tử", "thiet bi dien tu"], explain: "Bài khuyên tắt các thiết bị điện tử để dễ ngủ." },
    { q: "Một bạn thường thức khuya xem tivi thì hôm sau dễ gặp tình trạng nào?", choices: ["nhớ bài lâu hơn", "lớn nhanh hơn", "hay ngáp ngủ, khó tập trung"], a: 2, explain: "Thức khuya khiến ta ngáp ngủ, cáu gắt, khó tập trung." },
    { q: "Ý chính của bài là gì?", choices: ["Nên xem tivi nhiều hơn", "Ngủ đủ giấc rất quan trọng với sức khỏe và việc học, cần giữ thói quen ngủ tốt", "Chỉ trẻ em mới cần ngủ"], a: 1, explain: "Bài nêu lợi ích của giấc ngủ và cách để ngủ ngon." }
  ]},
  { title: "Cánh diều ngược gió", text: "Chiều thứ bảy, Tùng mang chiếc diều mới ra bãi đất trống thả cùng các bạn. Gió thổi mạnh từ phía trước mặt, ào ào làm tung bay vạt áo. Tùng chạy một đoạn, buông dây nhưng chiếc diều chỉ chao đảo rồi rơi xuống đất. Cậu thử lại ba, bốn lần đều thất bại. Tùng bực bội nói: “Gió ngược thế này thì làm sao diều bay được!” Ông nội ngồi trên hiên nhà nhìn thấy, bèn gọi cháu lại gần. Ông bảo: “Cháu cứ giữ chắc dây, quay mặt về phía gió rồi chạy thật nhanh. Diều chỉ bay cao khi có gió đẩy nó lên.” Tùng làm theo lời ông, và lạ thay, chiếc diều bỗng vút lên cao, kéo căng sợi dây trên tay cậu. Cả đám trẻ reo lên thích thú. Nhìn cánh diều lượn giữa trời xanh, Tùng chợt hiểu: gió ngược không phải là kẻ thù mà còn giúp diều bay cao. Từ đó, mỗi khi gặp khó khăn, cậu lại nhớ đến cánh diều ngược gió.", qs: [
    { q: "Vì sao Tùng bực bội?", choices: ["vì bị các bạn trêu", "vì thả diều nhiều lần nhưng diều đều rơi xuống", "vì chiếc diều bị rách"], a: 1, explain: "Cậu thử ba, bốn lần đều thất bại." },
    { q: "Ông nội khuyên Tùng làm gì?", choices: ["đợi lúc lặng gió mới thả", "bỏ cuộc và về nhà", "giữ chắc dây, quay mặt về phía gió rồi chạy thật nhanh"], a: 2, explain: "Đó là lời dặn của ông nội trong bài." },
    { q: "Từ “chao đảo” trong bài có nghĩa là gì?", choices: ["bay thẳng lên cao", "nghiêng ngả, không vững", "đứng yên một chỗ"], a: 1, explain: "Chiếc diều nghiêng ngả rồi rơi xuống đất." },
    { q: "Điều Tùng hiểu ra ở cuối bài là gì?", choices: ["Khó khăn có thể giúp ta vươn lên nếu biết cách đối mặt", "Không nên thả diều khi có gió", "Nên tránh mọi thử thách"], a: 0, explain: "Gió ngược lại giúp diều bay cao, như khó khăn giúp con người trưởng thành." }
  ]}
]);

/* Tập làm văn */
EXT.prompts("vi", 4, "tap-lam-van", [
  { title: "Miêu tả đồ vật: Chiếc bàn học của em", ask: "Hãy tả chiếc bàn học của em.", tips: ["Tả bao quát trước (chất liệu, màu sắc, kích thước) rồi tả các bộ phận.", "Dùng từ ngữ gợi tả, có thể dùng so sánh.", "Nêu công dụng và tình cảm của em với chiếc bàn."], outline: ["Mở bài: giới thiệu chiếc bàn học (ai tặng, đặt ở đâu).", "Thân bài: tả mặt bàn, ngăn kéo, chân bàn; những đồ vật đặt trên bàn; công dụng.", "Kết bài: tình cảm và cách giữ gìn."], sample: "Trong góc phòng của em có một chiếc bàn học bằng gỗ rất xinh xắn. Bố đã đóng tặng em nhân dịp em lên lớp Bốn. Mặt bàn hình chữ nhật, phủ lớp sơn màu vàng nhạt, nhẵn bóng như mặt hồ. Bên dưới có hai ngăn kéo để em cất vở và đồ dùng học tập. Bốn chiếc chân bàn vững chãi, đứng thẳng như bốn người lính gác. Ở góc bàn đặt một chiếc đèn nhỏ, tối nào cũng tỏa ánh sáng dịu nhẹ cho em học bài. Bên cạnh là chậu xương rồng bé xíu mà em rất thích. Mỗi ngày học xong, em đều lau bàn sạch sẽ và xếp sách vở gọn gàng. Em coi chiếc bàn như người bạn thân thiết cùng em chăm chỉ học tập." },
  { title: "Kể chuyện: Một lần em mắc lỗi", ask: "Hãy kể lại một lần em mắc lỗi và biết sửa sai.", tips: ["Kể theo trình tự: chuyện xảy ra thế nào, em đã làm gì sai.", "Nói rõ suy nghĩ, cảm xúc của em khi nhận ra lỗi.", "Nêu cách em sửa sai và bài học rút ra."], outline: ["Mở bài: giới thiệu lần em mắc lỗi.", "Thân bài: lỗi em đã mắc, cảm xúc, việc em làm để sửa sai.", "Kết bài: bài học em rút ra."], sample: "Có một lần em mắc lỗi khiến em day dứt mãi. Hôm ấy, giờ ra chơi, em mải đùa nghịch nên vô ý làm rơi hộp bút của bạn Hà xuống đất, một chiếc bút bị gãy. Em sợ bị mắng nên lặng lẽ về chỗ, không nói gì. Khi Hà thấy chiếc bút gãy, bạn buồn lắm. Nhìn gương mặt bạn, em thấy xấu hổ vô cùng. Cuối giờ, em đến gần Hà và nói: “Mình xin lỗi, chính mình làm gãy bút của bạn. Mình sẽ đền bạn chiếc bút khác.” Hà mỉm cười, bảo rằng bạn không giận nữa. Em thấy nhẹ nhõm hẳn. Em hiểu rằng dám nhận lỗi và sửa sai mới là người trung thực." },
  { title: "Viết đoạn văn nêu ý kiến: Học sinh nên giúp bố mẹ làm việc nhà", ask: "Viết đoạn văn nêu ý kiến của em về việc: Học sinh nên giúp bố mẹ làm việc nhà.", tips: ["Nêu rõ ý kiến (đồng ý hay không) ở câu mở đầu.", "Đưa ít nhất hai lí do hoặc ví dụ cụ thể.", "Kết đoạn bằng lời khuyên hoặc mong muốn."], outline: ["Câu mở đầu: nêu ý kiến.", "Các câu tiếp: lí do, việc làm cụ thể.", "Câu kết: khẳng định lại ý kiến."], sample: "Theo em, học sinh nên giúp bố mẹ làm việc nhà. Trước hết, bố mẹ vất vả cả ngày, khi được con giúp đỡ, bố mẹ sẽ đỡ mệt và vui hơn. Thứ hai, làm việc nhà giúp em biết tự lập, chăm chỉ và yêu thương gia đình. Ở nhà, em thường quét nhà, rửa bát và gấp quần áo giúp mẹ. Những việc nhỏ ấy không làm em chậm học mà còn giúp em thấy mình có ích. Vì vậy, các bạn hãy cùng em làm những việc vừa sức để giúp đỡ bố mẹ nhé!" }
]);

/* Tập làm văn nâng cao */
EXT.prompts("vi", 4, "tap-lam-van-nang-cao", [
  { title: "Tả chiếc xe đạp (dùng nhân hóa, so sánh)", ask: "Tả một chiếc xe đạp (hoặc đồ vật quen thuộc) trong gia đình em, dùng ít nhất một hình ảnh so sánh và một hình ảnh nhân hóa.", tips: ["Tả từ bao quát (màu sắc, hình dáng) đến chi tiết.", "Gán hành động, cảm xúc của người cho đồ vật.", "Nêu công dụng và tình cảm của em."], outline: ["Mở bài: giới thiệu chiếc xe và người sử dụng.", "Thân bài: tả khung xe, bánh xe, chuông, yên xe; hoạt động của xe mỗi ngày.", "Kết bài: tình cảm và cách giữ gìn."], sample: "Chiếc xe đạp của bố là người bạn đồng hành của gia đình em suốt nhiều năm. Khung xe sơn màu đỏ, tuy đã bạc đi vài chỗ nhưng vẫn sáng lên mỗi khi dưới nắng. Hai bánh xe tròn như hai chiếc đĩa, quay đều đều trên mặt đường. Chiếc chuông nhỏ trước ghi-đông kêu “kính coong”, như đang chào hỏi mọi người. Chiếc yên da đã sờn nhưng ngồi vẫn êm. Mỗi sáng, bố dắt xe ra cổng, xe như đang vươn vai chờ một ngày mới. Em yêu chiếc xe vì nó đã chở em đi qua bao con đường kỉ niệm. Em tự hứa sẽ lau chùi, tra dầu thường xuyên để xe luôn bền đẹp." },
  { title: "Kể chuyện sáng tạo: Cuộc trò chuyện trong hộp bút", ask: "Tưởng tượng các đồ dùng học tập trong hộp bút biết nói chuyện. Hãy kể lại cuộc trò chuyện giữa cây bút chì và cục tẩy.", tips: ["Dùng nhân hóa: cho đồ vật biết nói, suy nghĩ, cảm xúc.", "Sắp xếp lời thoại rõ ràng, có dấu gạch ngang hoặc ngoặc kép.", "Kết thúc bằng một bài học ý nghĩa."], outline: ["Mở bài: thời gian, không gian cuộc trò chuyện.", "Thân bài: cuộc tranh luận, lời giải thích, sự hiểu nhau.", "Kết bài: bài học rút ra."], sample: "Đêm xuống, trong hộp bút của Nam, các đồ dùng thức dậy trò chuyện. Cây bút chì than thở: “Mình chỉ thích viết, còn cậu cứ xóa đi những gì mình viết!” Cục tẩy buồn bã đáp: “Mình xóa là để bài của cậu sạch đẹp hơn mà.” Cây thước kẻ xen vào: “Hai bạn đừng cãi nhau, ai cũng có ích cả.” Bút chì chợt nhìn lại: mỗi lần viết, mình ngắn đi một chút, còn cục tẩy cũng nhỏ dần sau mỗi lần xóa. Cả hai đều hao mòn vì giúp Nam học giỏi. Bút chì xin lỗi, cục tẩy mỉm cười tha thứ. Sáng hôm sau, Nam mở hộp, thấy các bạn nằm ngay ngắn bên nhau. Câu chuyện nhắc em rằng mỗi người, mỗi vật đều có vai trò riêng và cần biết thông cảm cho nhau." },
  { title: "Đoạn văn nêu ý kiến: Không nên xả rác bừa bãi", ask: "Viết đoạn văn nêu ý kiến của em về việc: Không nên xả rác bừa bãi.", tips: ["Nêu ý kiến rõ ràng ở câu đầu.", "Đưa lí do (ảnh hưởng sức khỏe, môi trường, mĩ quan) và ví dụ.", "Kết đoạn bằng lời kêu gọi hành động."], outline: ["Mở đầu: nêu ý kiến.", "Các lí do: rác gây ô nhiễm, ảnh hưởng sức khỏe, làm mất vẻ đẹp; ví dụ cụ thể.", "Kết đoạn: lời kêu gọi."], sample: "Theo em, chúng ta không nên xả rác bừa bãi. Trước hết, rác vứt lung tung làm bẩn đường phố, sân trường và gây ra mùi khó chịu. Rác còn làm ô nhiễm nguồn nước, khiến cá và các sinh vật sống dưới nước bị chết. Hơn nữa, nơi có nhiều rác là nơi ruồi muỗi sinh sôi, dễ gây bệnh cho con người. Ở trường, em luôn bỏ rác đúng nơi quy định và nhắc các bạn cùng làm như vậy. Vì vậy, mỗi chúng ta hãy giữ gìn vệ sinh chung để môi trường luôn xanh, sạch, đẹp!" }
]);

