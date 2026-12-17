/* Tự nhiên và Xã hội lớp 1 – câu hỏi bổ sung (Kết nối tri thức với cuộc sống) */

EXT.items("tnxh", 1, "gia-dinh", [
  { q: "Bố của mẹ em, em gọi là gì?", choices: ["Ông nội", "Chú", "Ông ngoại"], a: 2, explain: "Bố của mẹ là ông ngoại.", emoji: "👴" },
  { q: "Anh trai của bố em, em gọi là gì?", choices: ["Chú", "Bác", "Cậu"], a: 1, explain: "Anh trai hoặc chị gái của bố em gọi là bác.", emoji: "👨" },
  { q: "Em trai của mẹ em, em gọi là gì?", choices: ["Cậu", "Bác", "Chú"], a: 0, explain: "Em trai của mẹ là cậu.", emoji: "👦" },
  { q: "Em gái của bố em, em gọi là gì? (gõ 1 từ)", answer: "cô", alts: ["Cô", "co"], explain: "Chị gái hoặc em gái của bố em gọi là cô.", emoji: "👩" },
  { q: "Đúng hay sai: Cả nhà cùng ăn cơm vui vẻ là thể hiện tình yêu thương.", choices: ["Đúng", "Sai"], a: 0, explain: "Bữa cơm gia đình giúp mọi người gần gũi, yêu thương nhau.", emoji: "🍚" },
  { q: "Em tắm rửa ở phòng nào?", choices: ["Phòng ngủ", "Phòng tắm", "Phòng khách"], a: 1, explain: "Em tắm rửa ở phòng tắm.", emoji: "🛁" },
  { q: "Khi nhà có khách, mọi người thường ngồi nói chuyện ở phòng nào?", choices: ["Nhà bếp", "Phòng ngủ", "Phòng khách"], a: 2, explain: "Phòng khách là nơi tiếp khách.", emoji: "🛋️" },
  { q: "Bà đưa cho em cốc nước. Em nên nhận như thế nào?", choices: ["Giật lấy cốc nước", "Nhận bằng hai tay và nói “Cháu cảm ơn bà”", "Quay đi, không nói gì"], a: 1, explain: "Nhận bằng hai tay và nói lời cảm ơn là lễ phép.", emoji: "🥛" },
  { q: "Trước khi ra khỏi nhà, em nên làm gì?", choices: ["Chào và nói cho bố mẹ biết em đi đâu", "Lặng lẽ đi ngay", "Khoá cửa lại rồi đi"], a: 0, explain: "Em xin phép và cho bố mẹ biết em đi đâu để bố mẹ yên tâm.", emoji: "🚪" },
  { q: "Bố, mẹ và các con cùng sống trong một nhà gọi là gì? (gõ 1 từ)", answer: "gia đình", alts: ["một gia đình", "gia dinh", "Gia đình"], explain: "Những người thân cùng sống chung tạo nên một gia đình.", emoji: "👪" },
  { q: "Việc nào thể hiện em yêu thương ông bà?", choices: ["Không nghe ông bà nói", "Làm ông bà buồn", "Hỏi thăm và nhường chỗ ngồi cho ông bà"], a: 2, explain: "Hỏi thăm, nhường nhịn ông bà là cách yêu thương, kính trọng.", emoji: "💗" },
  { q: "Gia đình em có bố, mẹ và em. Gia đình em có mấy người? (gõ một số)", answer: "3", alts: ["ba", "3 người", "ba người"], explain: "Bố, mẹ và em là 3 người.", emoji: "🔢" }
]);

EXT.items("tnxh", 1, "truong-hoc", [
  { q: "Em đến trường để làm gì?", choices: ["Chỉ để ngủ", "Học bài và kết bạn", "Chỉ để ăn"], a: 1, explain: "Em đến trường để học tập và kết bạn.", emoji: "🏫" },
  { q: "Những người cùng học với em trong lớp gọi là gì? (gõ 1–2 từ)", answer: "bạn học", alts: ["bạn", "các bạn", "bạn bè", "bạn cùng lớp", "bạn học sinh"], explain: "Các bạn cùng lớp là bạn học của em.", emoji: "🧑‍🤝‍🧑" },
  { q: "Em dùng gì để tẩy nét bút chì viết sai?", choices: ["Thước kẻ", "Tẩy (gôm)", "Bút mực"], a: 1, explain: "Cục tẩy (gôm) giúp xoá nét bút chì.", emoji: "🧽" },
  { q: "Em dùng vật gì để kẻ đường thẳng? (gõ 1–2 từ)", answer: "thước", alts: ["thước kẻ", "cái thước", "thuoc", "thuoc ke"], explain: "Em dùng thước kẻ để kẻ đường thẳng.", emoji: "📏" },
  { q: "Ở trường, em thấy mệt hoặc đau bụng. Sau khi báo cô giáo, em có thể đến đâu?", choices: ["Sân khấu", "Nhà để xe", "Phòng y tế"], a: 2, explain: "Phòng y tế có người giúp chăm sóc khi em không khoẻ.", emoji: "🏥" },
  { q: "Đúng hay sai: Em được vẽ bậy lên bàn ghế và tường lớp học.", choices: ["Đúng", "Sai"], a: 1, explain: "Em phải giữ gìn bàn ghế, tường lớp sạch đẹp.", emoji: "🖍️" },
  { q: "Em đến lớp muộn. Em nên làm gì?", choices: ["Chào cô và xin phép vào lớp", "Chạy thẳng vào chỗ ngồi", "Quay về nhà"], a: 0, explain: "Em chào và xin phép cô giáo trước khi vào lớp.", emoji: "⏰" },
  { q: "Lớp có bạn mới chuyển đến. Em nên làm gì?", choices: ["Không nói chuyện với bạn", "Trêu chọc bạn", "Chào và làm quen, rủ bạn cùng chơi"], a: 2, explain: "Em thân thiện, chào đón bạn mới.", emoji: "🤝" },
  { q: "Khi xếp hàng vào lớp, em nên làm gì?", choices: ["Xô đẩy bạn", "Đứng thẳng hàng, không chen lấn", "Chạy lung tung"], a: 1, explain: "Xếp hàng ngay ngắn, không chen lấn giúp mọi người an toàn.", emoji: "🚸" },
  { q: "Ngày khai giảng năm học mới thường vào tháng mấy? (gõ một số)", answer: "9", alts: ["tháng 9", "chín", "tháng chín"], explain: "Ngày khai giảng là ngày 5 tháng 9.", emoji: "🎒" },
  { q: "Khi cô giáo giảng bài, em cần làm gì?", choices: ["Chú ý lắng nghe", "Nói chuyện riêng", "Làm việc riêng"], a: 0, explain: "Chú ý nghe giảng giúp em hiểu bài.", emoji: "👂" },
  { q: "Em nhặt được cái bút của bạn rơi trong lớp. Em nên làm gì?", choices: ["Giữ lại cho mình", "Giấu đi", "Trả lại cho bạn hoặc đưa cô giáo"], a: 2, explain: "Nhặt được của rơi phải trả lại, đó là trung thực.", emoji: "✏️" }
]);

EXT.items("tnxh", 1, "cong-dong", [
  { q: "Em muốn gửi thư cho người thân ở xa. Em nhờ người lớn đưa đến đâu?", choices: ["Bưu điện", "Chợ", "Bệnh viện"], a: 0, explain: "Bưu điện nhận và gửi thư, bưu phẩm.", emoji: "✉️" },
  { q: "Em muốn mua sách vở mới. Em nhờ người lớn đưa đến đâu?", choices: ["Quầy bán cá", "Hiệu sách", "Trạm xe buýt"], a: 1, explain: "Hiệu sách bán sách, vở và đồ dùng học tập.", emoji: "📚" },
  { q: "Thầy cô giáo làm công việc gì? (gõ 1–2 từ)", answer: "dạy học", alts: ["dạy", "dạy học sinh", "day hoc"], explain: "Thầy cô giáo dạy học cho học sinh.", emoji: "👩‍🏫" },
  { q: "Phương tiện nào đi trên mặt nước?", choices: ["Xe đạp", "Xe buýt", "Thuyền"], a: 2, explain: "Thuyền đi trên sông, hồ, biển.", emoji: "⛵" },
  { q: "Phương tiện nào bay trên bầu trời? (gõ 1–2 từ)", answer: "máy bay", alts: ["may bay", "chiếc máy bay", "cái máy bay"], explain: "Máy bay bay trên bầu trời.", emoji: "✈️" },
  { q: "Đúng hay sai: Em được chơi đùa giữa lòng đường.", choices: ["Đúng", "Sai"], a: 1, explain: "Chơi giữa lòng đường rất nguy hiểm vì có xe qua lại.", emoji: "🚫" },
  { q: "Người đi bộ nên đi ở phần đường nào cho an toàn?", choices: ["Giữa đường", "Vỉa hè", "Sát bánh xe"], a: 1, explain: "Vỉa hè dành cho người đi bộ.", emoji: "🚶" },
  { q: "Chú bộ đội làm công việc gì?", choices: ["Bảo vệ Tổ quốc", "Bán rau ở chợ", "Chữa bệnh cho em"], a: 0, explain: "Bộ đội bảo vệ đất nước và giữ bình yên cho mọi người.", emoji: "🪖" },
  { q: "Em đi chợ hoặc siêu thị đông người. Em nên làm gì?", choices: ["Chạy đi chơi một mình", "Nắm tay người lớn, không rời xa", "Đi theo người lạ"], a: 1, explain: "Nắm tay người lớn giúp em không bị lạc.", emoji: "🛒" },
  { q: "Ở thư viện hay bệnh viện, em nên nói chuyện như thế nào?", choices: ["Hét to", "Chạy nhảy", "Nói nhỏ nhẹ"], a: 2, explain: "Nơi công cộng cần giữ yên lặng, không làm phiền người khác.", emoji: "🤫" },
  { q: "Hàng xóm là những người như thế nào?", choices: ["Sống gần nhà em", "Sống ở nước khác", "Chỉ sống trong nhà em"], a: 0, explain: "Hàng xóm là những người sống gần nhà em.", emoji: "🏘️" },
  { q: "Khi có cháy, người lớn gọi số điện thoại nào để chữa cháy? (gõ một số)", answer: "114", alts: ["114 ", "một một bốn"], explain: "Số 114 là số gọi cứu hoả.", emoji: "🚒" }
]);

EXT.items("tnxh", 1, "thuc-vat-dong-vat", [
  { q: "Bộ phận nào của cây thường có màu đẹp và toả hương thơm?", choices: ["Rễ", "Hoa", "Thân"], a: 1, explain: "Hoa có nhiều màu sắc và hương thơm.", emoji: "🌸" },
  { q: "Lá cây thường có màu gì? (gõ 1 từ)", answer: "xanh", alts: ["màu xanh", "xanh lá", "xanh lục"], explain: "Lá cây thường có màu xanh.", emoji: "🍃" },
  { q: "Cây nào cho bóng mát ở sân trường?", choices: ["Cây lúa", "Cây cải", "Cây bàng"], a: 2, explain: "Cây bàng to, có tán lá rộng nên cho bóng mát.", emoji: "🌳" },
  { q: "Con vật nào là động vật hoang dã, sống trong rừng?", choices: ["Con mèo", "Con hổ", "Con gà"], a: 1, explain: "Con hổ sống hoang dã trong rừng.", emoji: "🐯" },
  { q: "Con vật nào kêu “meo meo”? (gõ 1–2 từ)", answer: "mèo", alts: ["con mèo", "meo"], explain: "Con mèo kêu “meo meo”.", emoji: "🐱" },
  { q: "Con vật nào có vòi dài và thân hình to lớn? (gõ 1–2 từ)", answer: "voi", alts: ["con voi"], explain: "Con voi có chiếc vòi dài.", emoji: "🐘" },
  { q: "Con vật nào cho chúng ta sữa?", choices: ["Con bò", "Con cá", "Con gà"], a: 0, explain: "Bò sữa cho chúng ta sữa để uống.", emoji: "🐄" },
  { q: "Đúng hay sai: Cây cần ánh sáng, nước và không khí để sống.", choices: ["Đúng", "Sai"], a: 0, explain: "Thiếu những thứ đó, cây sẽ héo và chết.", emoji: "☀️" },
  { q: "Em thấy bạn bẻ cành, hái hoa ở công viên. Em nên làm gì?", choices: ["Bẻ cùng bạn", "Khuyên bạn không bẻ cành, hái hoa", "Cười và không nói gì"], a: 1, explain: "Em cần bảo vệ cây xanh và nhắc bạn cùng giữ gìn.", emoji: "🌷" },
  { q: "Con trâu giúp bác nông dân làm việc gì?", choices: ["Dạy học", "Bán hàng", "Cày ruộng"], a: 2, explain: "Trâu kéo cày giúp nông dân làm ruộng.", emoji: "🐃" },
  { q: "Hoa sen thường mọc ở đâu?", choices: ["Trong ao, hồ", "Trên sa mạc", "Trên núi tuyết"], a: 0, explain: "Hoa sen mọc dưới nước ở ao, hồ, đầm.", emoji: "🪷" },
  { q: "Sau khi vuốt ve chó, mèo, em nên làm gì?", choices: ["Đưa tay lên miệng", "Rửa tay bằng xà phòng", "Lau tay vào áo"], a: 1, explain: "Rửa tay bằng xà phòng giúp loại bỏ vi trùng.", emoji: "🧼" }
]);

EXT.items("tnxh", 1, "co-the-giac-quan", [
  { q: "Em nhìn thấy các màu sắc bằng bộ phận nào? (gõ 1 từ)", answer: "mắt", alts: ["đôi mắt", "con mắt", "mat"], explain: "Mắt giúp em nhìn thấy màu sắc, hình dạng.", emoji: "👁️" },
  { q: "Em nghe thấy tiếng chim hót nhờ bộ phận nào?", choices: ["Tai", "Mũi", "Miệng"], a: 0, explain: "Tai giúp em nghe âm thanh.", emoji: "👂" },
  { q: "Em ngửi thấy mùi hoa thơm nhờ bộ phận nào?", choices: ["Tai", "Mũi", "Tay"], a: 1, explain: "Mũi giúp em ngửi các mùi.", emoji: "👃" },
  { q: "Em biết vị ngọt, mặn, chua nhờ bộ phận nào?", choices: ["Mắt", "Da", "Lưỡi"], a: 2, explain: "Lưỡi giúp em nếm các vị.", emoji: "👅" },
  { q: "Em chạm vào viên đá lạnh và thấy lạnh nhờ bộ phận nào?", choices: ["Mũi", "Tai", "Da"], a: 2, explain: "Da giúp em cảm nhận nóng, lạnh, mềm, cứng.", emoji: "🧊" },
  { q: "Cơ thể em có mấy con mắt? (gõ một số)", answer: "2", alts: ["hai", "2 mắt", "hai mắt"], explain: "Mỗi người có hai mắt.", emoji: "👀" },
  { q: "Mỗi bàn chân của em có mấy ngón? (gõ một số)", answer: "5", alts: ["năm", "5 ngón", "năm ngón"], explain: "Mỗi bàn chân có năm ngón.", emoji: "🦶" },
  { q: "Đúng hay sai: Em nên dụi mắt bằng tay bẩn.", choices: ["Đúng", "Sai"], a: 1, explain: "Tay bẩn có vi trùng, dụi mắt có thể làm đau mắt.", emoji: "🙈" },
  { q: "Em nên xem ti vi như thế nào để bảo vệ mắt?", choices: ["Ngồi xa màn hình và không xem quá lâu", "Ngồi sát màn hình", "Xem suốt cả ngày"], a: 0, explain: "Ngồi xa và xem ít thời gian giúp mắt không bị mỏi.", emoji: "📺" },
  { q: "Việc nào KHÔNG nên làm để bảo vệ đôi tai?", choices: ["Nghe nhạc nhỏ", "Ngoáy tai bằng vật nhọn", "Giữ vành tai sạch sẽ"], a: 1, explain: "Vật nhọn có thể làm đau, tổn thương tai.", emoji: "🚫" },
  { q: "Bạn em không nhìn thấy đường. Em nên làm gì?", choices: ["Trêu bạn", "Bỏ đi", "Nhẹ nhàng hỏi và giúp đỡ bạn"], a: 2, explain: "Em giúp đỡ những bạn gặp khó khăn.", emoji: "🦯" },
  { q: "Chạy nhảy, tập thể dục thường xuyên giúp cơ thể thế nào?", choices: ["Khoẻ mạnh", "Dễ ốm", "Mệt mỏi mãi"], a: 0, explain: "Vận động đều đặn làm cơ thể khoẻ mạnh, nhanh nhẹn.", emoji: "🏃" }
]);

EXT.items("tnxh", 1, "an-uong-ve-sinh-an-toan", [
  { q: "Món nào chứa nhiều vi-ta-min tốt cho cơ thể?", choices: ["Kẹo ngọt", "Quả cam", "Nước ngọt có ga"], a: 1, explain: "Quả cam có nhiều vi-ta-min C.", emoji: "🍊" },
  { q: "Bữa ăn nào đủ chất cho cơ thể?", choices: ["Chỉ ăn bánh kẹo", "Chỉ ăn thịt", "Cơm, rau, thịt hoặc cá"], a: 2, explain: "Ăn đủ cơm, rau, thịt cá giúp em lớn khoẻ.", emoji: "🍱" },
  { q: "Trời nóng, em ra nhiều mồ hôi. Em nên làm gì?", choices: ["Uống đủ nước sạch", "Nhịn không uống nước", "Uống thật nhiều nước ngọt"], a: 0, explain: "Em cần uống đủ nước sạch để cơ thể không mệt.", emoji: "💧" },
  { q: "Đúng hay sai: Ăn nhiều rau xanh tốt cho cơ thể.", choices: ["Đúng", "Sai"], a: 0, explain: "Rau xanh có nhiều chất giúp em khoẻ mạnh.", emoji: "🥬" },
  { q: "Sau khi đi vệ sinh, em cần rửa gì? (gõ 1 từ)", answer: "tay", alts: ["rửa tay", "hai tay", "bàn tay"], explain: "Em rửa tay bằng xà phòng để sạch vi trùng.", emoji: "🚰" },
  { q: "Thức ăn bị mốc hoặc có mùi thiu. Em nên làm gì?", choices: ["Ăn thử một chút", "Không ăn và báo người lớn", "Cho bạn ăn"], a: 1, explain: "Thức ăn hỏng làm đau bụng, em không được ăn.", emoji: "🤢" },
  { q: "Em thấy chai nước lạ trong nhà, không biết là gì. Em nên làm gì?", choices: ["Mở ra ngửi và uống thử", "Mang đi chơi", "Không uống, hỏi người lớn"], a: 2, explain: "Có thể là hoá chất độc hại, em phải hỏi người lớn.", emoji: "⚠️" },
  { q: "Khi cần gọi cấp cứu, người lớn gọi số nào? (gõ một số)", answer: "115", alts: ["một một năm"], explain: "Số 115 là số gọi cấp cứu.", emoji: "🚑" },
  { q: "Em muốn ngồi hóng gió ở lan can ban công cao. Em nên làm gì?", choices: ["Không trèo, không ngồi lên lan can", "Trèo lên ngồi cho thích", "Nghiêng người ra ngoài nhìn"], a: 0, explain: "Trèo lên lan can rất dễ bị ngã.", emoji: "🏢" },
  { q: "Em bị bỏng nhẹ do nước nóng. Em nên làm gì?", choices: ["Bôi kem đánh răng", "Chạm vào cho đỡ đau", "Xả nước mát và báo người lớn"], a: 2, explain: "Xả nước mát giúp bớt đau, báo người lớn để được giúp đỡ.", emoji: "🔥" },
  { q: "Khi ăn cơm, em nên ăn như thế nào?", choices: ["Vừa ăn vừa chạy nhảy", "Ăn chậm, nhai kĩ", "Ăn thật nhanh"], a: 1, explain: "Nhai kĩ giúp dễ tiêu hoá và không bị hóc.", emoji: "😋" },
  { q: "Em dùng gì để đánh răng? (gõ 1–2 từ)", answer: "bàn chải", alts: ["bàn chải đánh răng", "ban chai", "bàn chải và kem đánh răng"], explain: "Em dùng bàn chải và kem đánh răng.", emoji: "🪥" }
]);

EXT.items("tnxh", 1, "trai-dat-bau-troi", [
  { q: "Ban ngày trời quang, bầu trời có màu gì?", choices: ["Màu đen", "Màu xanh", "Màu đỏ"], a: 1, explain: "Ban ngày trời quang đãng, bầu trời màu xanh.", emoji: "🌤️" },
  { q: "Nước từ trên trời rơi xuống gọi là gì? (gõ 1 từ)", answer: "mưa", alts: ["trời mưa", "cơn mưa", "mua"], explain: "Nước từ đám mây rơi xuống là mưa.", emoji: "🌧️" },
  { q: "Đúng hay sai: Mặt Trời cho chúng ta ánh sáng và hơi ấm.", choices: ["Đúng", "Sai"], a: 0, explain: "Nhờ Mặt Trời, ban ngày có ánh sáng và ấm áp.", emoji: "☀️" },
  { q: "Em có nên nhìn thẳng vào Mặt Trời không?", choices: ["Có, nhìn thật lâu", "Có, nhìn bằng mắt thường", "Không, vì rất hại cho mắt"], a: 2, explain: "Nhìn thẳng vào Mặt Trời làm mắt bị tổn thương.", emoji: "🕶️" },
  { q: "Mùa đông trời lạnh. Em nên mặc như thế nào?", choices: ["Áo ấm", "Áo thun mỏng", "Chỉ mặc quần cộc"], a: 0, explain: "Mặc áo ấm giúp em không bị cảm lạnh.", emoji: "🧥" },
  { q: "Mùa xuân, cây cối thường như thế nào?", choices: ["Khô héo hết", "Đâm chồi, nảy lộc", "Bị tuyết phủ"], a: 1, explain: "Mùa xuân cây đâm chồi, ra lá non.", emoji: "🌱" },
  { q: "Tết Nguyên đán thường vào mùa nào? (gõ 1 từ)", answer: "xuân", alts: ["mùa xuân", "xuan"], explain: "Tết đến là bắt đầu mùa xuân.", emoji: "🎆" },
  { q: "Bản tin dự báo thời tiết cho em biết điều gì?", choices: ["Giá rau ở chợ", "Giờ chiếu phim", "Ngày mai nắng hay mưa"], a: 2, explain: "Dự báo thời tiết cho biết trời nắng, mưa, nóng hay lạnh.", emoji: "📺" },
  { q: "Trái Đất, nơi chúng ta sống, có hình dạng giống vật nào?", choices: ["Quả bóng", "Cái bàn", "Quyển vở"], a: 0, explain: "Trái Đất có dạng hình cầu như quả bóng.", emoji: "🌍" },
  { q: "Trời có bão, gió rất to. Em nên làm gì?", choices: ["Ra sân chơi", "Ở trong nhà an toàn", "Trèo cây xem gió"], a: 1, explain: "Ở trong nhà giúp em tránh nguy hiểm khi có bão.", emoji: "🌪️" },
  { q: "Trời nóng, em nên mặc quần áo như thế nào?", choices: ["Dày và kín", "Áo len", "Mỏng, thoáng mát"], a: 2, explain: "Quần áo mỏng, thoáng giúp em đỡ nóng.", emoji: "👕" },
  { q: "Mặt Trời mọc vào buổi nào trong ngày? (gõ 1 từ)", answer: "sáng", alts: ["buổi sáng", "sáng sớm", "sang"], explain: "Mặt Trời mọc vào buổi sáng.", emoji: "🌅" }
]);

EXT.items("tnxh", 1, "phan-loai-so-sanh", [
  { q: "Nhóm nào gồm toàn con vật sống dưới nước?", choices: ["Cá, tôm, cua", "Cá, gà, mèo", "Tôm, chó, trâu"], a: 0, explain: "Cá, tôm, cua đều sống dưới nước.", emoji: "🐟" },
  { q: "Nhóm nào gồm toàn đồ dùng trong nhà bếp?", choices: ["Bút, thước, vở", "Nồi, chảo, bát", "Giường, gối, chăn"], a: 1, explain: "Nồi, chảo, bát dùng để nấu và ăn.", emoji: "🍳" },
  { q: "Nhóm nào gồm toàn quả?", choices: ["Cam, cải, xoài", "Chuối, bắp cải, su hào", "Cam, chuối, xoài"], a: 2, explain: "Cam, chuối, xoài là các loại quả.", emoji: "🍌" },
  { q: "Con nào KHÔNG phải loài chim?", choices: ["Chim sẻ", "Cá chép", "Chim bồ câu"], a: 1, explain: "Cá chép là loài cá, sống dưới nước.", emoji: "🐦" },
  { q: "Vì sao phải đánh răng trước khi đi ngủ?", choices: ["Để răng sạch, ít bị sâu", "Để ngủ nhanh hơn", "Để trời mau sáng"], a: 0, explain: "Đánh răng giúp loại bỏ thức ăn thừa, tránh sâu răng.", emoji: "🪥" },
  { q: "Vì sao không được nghịch ổ điện?", choices: ["Vì ổ điện bẩn", "Vì ổ điện rất nặng", "Vì có thể bị điện giật rất nguy hiểm"], a: 2, explain: "Điện giật có thể làm em bị thương nặng.", emoji: "⚡" },
  { q: "Vì sao em cần ngủ đủ giấc?", choices: ["Để không phải học", "Để cơ thể khoẻ và học tốt", "Để đi chơi nhiều hơn"], a: 1, explain: "Ngủ đủ giúp cơ thể khoẻ, đầu óc minh mẫn.", emoji: "😴" },
  { q: "Vì sao người đi bộ nên đi trên vỉa hè?", choices: ["Để tránh xe cộ", "Để đi nhanh hơn", "Để nhìn được cửa hàng"], a: 0, explain: "Vỉa hè tách người đi bộ khỏi xe cộ nên an toàn hơn.", emoji: "🚶" },
  { q: "Con voi và con kiến, con nào to hơn? (gõ 1–2 từ)", answer: "con voi", alts: ["voi"], explain: "Con voi to hơn con kiến rất nhiều.", emoji: "🐘" },
  { q: "Nhóm nào gồm toàn người làm việc ở bệnh viện?", choices: ["Thợ xây, nông dân", "Cô giáo, bác bảo vệ trường", "Bác sĩ, y tá"], a: 2, explain: "Bác sĩ và y tá chăm sóc người bệnh ở bệnh viện.", emoji: "👩‍⚕️" },
  { q: "Viên sỏi và chiếc lông chim, vật nào nặng hơn? (gõ 1–2 từ)", answer: "viên sỏi", alts: ["sỏi", "hòn sỏi", "vien soi"], explain: "Viên sỏi nặng hơn chiếc lông chim.", emoji: "🪨" },
  { q: "Gà và chó, con nào có hai chân? (gõ 1–2 từ)", answer: "gà", alts: ["con gà", "ga"], explain: "Gà có hai chân, chó có bốn chân.", emoji: "🐔" }
]);

EXT.items("tnxh", 1, "tinh-huong-an-toan", [
  { q: "Bạn rủ em trèo lên mái nhà để chơi. Em nên làm gì?", choices: ["Trèo theo bạn", "Từ chối và khuyên bạn không trèo", "Trèo nhưng không nói ai"], a: 1, explain: "Trèo cao rất dễ ngã, em phải từ chối.", emoji: "🧗" },
  { q: "Người lạ hỏi địa chỉ nhà em. Em có nên nói không? (gõ Có hoặc Không)", answer: "không", alts: ["khong", "không nên", "Không"], explain: "Em không nói thông tin nhà cho người lạ.", emoji: "🙅" },
  { q: "Em thấy hai bạn đang đánh nhau. Em nên làm gì?", choices: ["Cổ vũ hai bạn", "Đánh cùng", "Gọi cô giáo hoặc người lớn đến giúp"], a: 2, explain: "Báo người lớn để tách hai bạn ra và giữ an toàn.", emoji: "🧑‍🏫" },
  { q: "Em thấy lọ thuốc diệt côn trùng để dưới đất. Em nên làm gì?", choices: ["Không chạm vào, báo người lớn", "Mở ra xem", "Mang ra chơi"], a: 0, explain: "Hoá chất có thể gây độc, em không được chạm vào.", emoji: "☠️" },
  { q: "Em muốn chơi bóng. Em nên chơi ở đâu cho an toàn?", choices: ["Ngoài lòng đường", "Ở sân chơi, nơi không có xe", "Trên cầu thang"], a: 1, explain: "Sân chơi không có xe cộ nên an toàn.", emoji: "⚽" },
  { q: "Em thấy dây điện đứt rơi xuống đường. Em nên làm gì?", choices: ["Cầm lên xem", "Dùng tay kéo ra", "Tránh xa và báo người lớn"], a: 2, explain: "Dây điện đứt có thể gây điện giật.", emoji: "⚡" },
  { q: "Em đi bơi cần có ai đi cùng? (gõ 1–2 từ)", answer: "người lớn", alts: ["bố mẹ", "nguoi lon", "người lớn đi cùng"], explain: "Có người lớn bên cạnh giúp em an toàn khi bơi.", emoji: "🏊" },
  { q: "Có người lạ nói: “Bố mẹ nhờ chú đón cháu về.” Em nên làm gì?", choices: ["Không đi theo, báo cô giáo hoặc gọi bố mẹ", "Đi theo ngay", "Đưa cặp cho người đó"], a: 0, explain: "Em chỉ đi với người mà bố mẹ đã dặn trước.", emoji: "🚷" },
  { q: "Em ngửi thấy mùi gas trong bếp. Em nên làm gì?", choices: ["Bật lửa kiểm tra", "Bật công tắc điện", "Báo người lớn ngay, không bật lửa"], a: 2, explain: "Gas rất dễ cháy nổ, em báo người lớn ngay.", emoji: "🔥" },
  { q: "Đúng hay sai: Khi đi chơi, em phải xin phép và cho bố mẹ biết em đi đâu.", choices: ["Đúng", "Sai"], a: 0, explain: "Bố mẹ biết em ở đâu thì sẽ yên tâm và giúp em an toàn.", emoji: "📢" },
  { q: "Trời có sấm sét, em nên ở ngoài sân hay trong nhà? (gõ 1–2 từ)", answer: "trong nhà", alts: ["nhà", "ở trong nhà", "trong nha"], explain: "Ở trong nhà an toàn hơn khi có sấm sét.", emoji: "⛈️" },
  { q: "Bố mẹ chưa đến đón. Em nên làm gì?", choices: ["Đi theo người lạ", "Tự đi bộ về một mình", "Đứng chờ ở cổng trường hoặc nhờ cô giáo giúp"], a: 2, explain: "Em chờ ở nơi an toàn và nhờ cô giáo giúp.", emoji: "🏫" }
]);

EXT.items("tnxh", 1, "thu-tu-viec-lam", [
  { q: "Thứ tự nào đúng khi đánh răng?", choices: ["Súc miệng, chải răng, bóp kem", "Bóp kem, chải răng, súc miệng", "Chải răng, bóp kem, súc miệng"], a: 1, explain: "Em bóp kem lên bàn chải, chải răng rồi súc miệng.", emoji: "🪥" },
  { q: "Tối hôm trước ngày đi học, em nên làm gì?", choices: ["Soạn sách vở vào cặp", "Vứt sách vở", "Để sáng mới nhớ"], a: 0, explain: "Soạn sách vở trước giúp em không bị quên đồ.", emoji: "🎒" },
  { q: "Sau mùa hè là mùa nào?", choices: ["Mùa xuân", "Mùa đông", "Mùa thu"], a: 2, explain: "Các mùa nối tiếp: xuân, hạ, thu, đông.", emoji: "🍂" },
  { q: "Sau mùa đông là mùa nào? (gõ 1 từ)", answer: "xuân", alts: ["mùa xuân", "xuan"], explain: "Sau mùa đông là mùa xuân, rồi lại đến mùa hè.", emoji: "🌸" },
  { q: "Cây ra hoa rồi tiếp theo thế nào?", choices: ["Quả chín rồi mới ra hoa", "Hoa nở, kết quả, quả chín", "Quả rụng rồi hoa mới nở"], a: 1, explain: "Hoa nở rồi kết thành quả, quả lớn dần và chín.", emoji: "🍎" },
  { q: "Thứ tự nào đúng khi tắm?", choices: ["Lau khô, xả nước, làm ướt người", "Xả nước, xoa xà phòng, làm ướt người", "Làm ướt người, xoa xà phòng, xả nước sạch, lau khô"], a: 2, explain: "Em làm ướt, xoa xà phòng, xả sạch rồi lau khô người.", emoji: "🚿" },
  { q: "Thứ tự nào đúng khi ăn quả?", choices: ["Rửa quả, gọt vỏ, rồi ăn", "Ăn rồi mới rửa", "Gọt vỏ, ăn, rồi rửa"], a: 0, explain: "Rửa quả sạch trước khi ăn để tránh vi trùng.", emoji: "🍐" },
  { q: "Nghe tiếng trống báo hết giờ ra chơi, em nên làm gì?", choices: ["Chơi thêm một lúc", "Xếp hàng ngay ngắn rồi vào lớp", "Chạy ra ngoài sân"], a: 1, explain: "Em xếp hàng và vào lớp để bắt đầu giờ học.", emoji: "🔔" },
  { q: "Sau thứ Hai là thứ mấy? (gõ 1–2 từ)", answer: "thứ ba", alts: ["ba", "thứ 3", "thu ba", "3"], explain: "Thứ Hai, thứ Ba, thứ Tư…", emoji: "📅" },
  { q: "Ngày liền trước thứ Bảy là thứ mấy?", choices: ["Thứ Tư", "Chủ nhật", "Thứ Sáu"], a: 2, explain: "Thứ Sáu rồi đến thứ Bảy.", emoji: "🗓️" },
  { q: "Buổi tối, thứ tự nào hợp lí nhất?", choices: ["Ngủ, đánh răng, ăn tối", "Ăn tối, đánh răng, đi ngủ", "Đánh răng, ngủ, ăn tối"], a: 1, explain: "Em ăn tối trước, đánh răng rồi mới đi ngủ.", emoji: "🌙" },
  { q: "Một ngày mới bắt đầu bằng buổi nào? (gõ 1 từ)", answer: "sáng", alts: ["buổi sáng", "sáng sớm", "sang"], explain: "Ngày mới bắt đầu từ buổi sáng.", emoji: "🌄" }
]);
