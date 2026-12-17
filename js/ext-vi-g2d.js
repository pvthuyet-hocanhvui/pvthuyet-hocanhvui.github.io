/* Tiếng Việt lớp 2 – bổ sung: Từ ngữ nâng cao */
EXT.items("vi", 2, "tu-ngu-nang-cao", [
  { q: "Từ “lưng” trong câu nào chỉ bộ phận của chiếc ghế?", choices: ["Mẹ đấm lưng cho bà.", "Bé tựa vào lưng ghế.", "Bác nông dân cúi lưng gặt lúa."], a: 1, explain: "“Lưng ghế” là phần để tựa của chiếc ghế." },
  { q: "Từ “đầu” trong câu nào chỉ nơi bắt đầu của một con đường, một xóm làng?", choices: ["Bé đội mũ trên đầu.", "Em gội đầu bằng dầu gội.", "Đầu làng có một cây đa."], a: 2, explain: "“Đầu làng” là chỗ bắt đầu của làng." },
  { q: "Từ “tai” trong câu nào chỉ bộ phận của cái ấm?", choices: ["Thỏ có đôi tai dài.", "Em lắng tai nghe cô giảng bài.", "Chiếc ấm bị sứt một bên tai."], a: 2, explain: "“Tai ấm” là chỗ để cầm của cái ấm." },
  { q: "Trong các từ sau, từ nào là từ ghép?", choices: ["cặp sách", "lon ton", "nhỏ nhắn"], a: 0, explain: "“Cặp sách” ghép từ hai tiếng có nghĩa: cặp, sách." },
  { q: "Em hãy chọn từ láy trong các từ sau.", choices: ["sông núi", "mênh mông", "trường học"], a: 1, explain: "“Mênh mông” có hai tiếng giống nhau về âm đầu." },
  { q: "Từ ghép nào chỉ đồ dùng để ăn cơm?", choices: ["bút vở", "bát đũa", "mũ nón"], a: 1, explain: "Bát đũa dùng để ăn cơm." },
  { q: "Tìm từ láy trong câu: “Mưa rơi lộp bộp trên mái nhà.” (gõ 1 từ láy)", answer: "lộp bộp", alts: ["lop bop"], explain: "“Lộp bộp” là từ láy tả tiếng mưa rơi." },
  { q: "Điền tiếng để thành từ láy tả tiếng gió, tiếng lá: rì … (gõ 1 tiếng)", answer: "rào", alts: ["rì rào", "ri rao", "rao"], explain: "“Rì rào” là từ láy tả tiếng gió thổi, lá rung." },
  { q: "Trong ba từ sau, từ nào KHÔNG phải từ láy?", choices: ["đủng đỉnh", "thập thò", "nhà cửa"], a: 2, explain: "“Nhà cửa” là từ ghép, hai tiếng đều có nghĩa." },
  { q: "Từ láy nào tả tiếng mưa rơi nhẹ?", choices: ["lung linh", "tí tách", "lon ton"], a: 1, explain: "“Tí tách” tả tiếng giọt mưa rơi." },
  { q: "“Bông hoa” là từ láy. Đúng hay sai?", choices: ["Đúng", "Sai"], a: 1, explain: "“Bông hoa” là từ ghép vì cả hai tiếng đều có nghĩa." },
  { q: "Từ “quần áo” là từ ghép hay từ láy? (gõ: ghép hoặc láy)", answer: "ghép", alts: ["từ ghép", "tu ghep", "ghep"], explain: "“Quần áo” ghép từ hai tiếng có nghĩa: quần, áo." }
]);

  /* Mở rộng câu */
  EXT.items("vi", 2, "mo-rong-cau", [
    { q: "Câu “Hôm qua, lớp em đi thăm vườn thú.” Bộ phận trả lời câu hỏi “Khi nào?” là gì?", choices: ["lớp em", "vườn thú", "Hôm qua"], a: 2, explain: "“Hôm qua” chỉ thời gian." },
    { q: "Câu “Bé chơi đồ chơi trong phòng khách.” Bộ phận trả lời câu hỏi “Ở đâu?” là gì?", choices: ["Bé", "trong phòng khách", "chơi đồ chơi"], a: 1, explain: "“Trong phòng khách” chỉ nơi chốn." },
    { q: "Câu “Bạn Lan được cô khen vì học giỏi.” Bộ phận trả lời câu hỏi “Vì sao?” là gì?", choices: ["Bạn Lan", "được cô khen", "vì học giỏi"], a: 2, explain: "“Vì học giỏi” nói lí do bạn Lan được khen." },
    { q: "Trong câu “Đàn vịt bơi ở bờ ao.”, bộ phận “ở bờ ao” trả lời câu hỏi “Khi nào?”. Đúng hay sai?", choices: ["Đúng", "Sai"], a: 1, explain: "“Ở bờ ao” trả lời câu hỏi “Ở đâu?”, không phải “Khi nào?”." },
    { q: "Trong câu “Mẹ nấu cơm lúc năm giờ chiều.”, bộ phận chỉ thời gian là gì? (gõ cụm từ)", answer: "lúc năm giờ chiều", alts: ["năm giờ chiều", "lúc 5 giờ chiều", "lúc nam gio chieu"], explain: "“Lúc năm giờ chiều” trả lời câu hỏi “Khi nào?”." },
    { q: "Để hỏi bộ phận “ở vườn” trong câu “Em tưới cây ở vườn.”, ta dùng từ để hỏi nào? (gõ 2 từ)", answer: "ở đâu", alts: ["o dau", "Ở đâu"], explain: "“Ở vườn” chỉ nơi chốn nên hỏi “Ở đâu?”." },
    { q: "Câu hỏi “Đàn cá bơi ở đâu?” Câu trả lời nào đúng?", choices: ["Đàn cá bơi vào mùa hè.", "Đàn cá bơi vì nóng.", "Đàn cá bơi dưới hồ."], a: 2, explain: "“Dưới hồ” trả lời câu hỏi “Ở đâu?”." },
    { q: "Thêm bộ phận chỉ nơi chốn vào câu “Bà em trồng rau …”", choices: ["hôm qua", "ở sau nhà", "vì thích"], a: 1, explain: "“Ở sau nhà” chỉ nơi chốn." },
    { q: "Thêm bộ phận trả lời câu hỏi “Vì sao?” vào câu “Em mặc áo ấm …”", choices: ["ở trong tủ", "sáng mai", "vì trời rét"], a: 2, explain: "“Vì trời rét” nói lí do em mặc áo ấm." },
    { q: "Câu nào có bộ phận chỉ thời gian đứng ở đầu câu?", choices: ["Em đọc sách ở thư viện.", "Mỗi buổi tối, em đọc sách.", "Em đọc sách vì thích."], a: 1, explain: "“Mỗi buổi tối” chỉ thời gian, đứng đầu câu." },
    { q: "Mở rộng câu “Cả nhà em ăn cơm.” bằng bộ phận trả lời câu hỏi “Khi nào?”. Câu nào đúng?", choices: ["Cả nhà em ăn cơm vào bữa trưa.", "Cả nhà em ăn cơm trong bếp.", "Cả nhà em ăn cơm vì đói."], a: 0, explain: "“Vào bữa trưa” chỉ thời gian." },
    { q: "Từ nào thường mở đầu bộ phận chỉ nguyên nhân? (gõ 1 từ)", answer: "vì", alts: ["bởi vì", "bởi", "vi"], explain: "Bộ phận chỉ nguyên nhân thường bắt đầu bằng “vì”." }
  ]);

  /* So sánh */
  EXT.items("vi", 2, "so-sanh", [
    { q: "Trong câu “Tiếng suối trong như tiếng hát.”, tiếng suối được so sánh với gì?", choices: ["tiếng gió", "tiếng mưa", "tiếng hát"], a: 2, explain: "Tiếng suối được so sánh với tiếng hát." },
    { q: "Câu “Quả cam tròn như quả bóng.” Hai sự vật giống nhau ở điểm nào?", choices: ["màu sắc", "vị ngọt", "hình dạng tròn"], a: 2, explain: "Quả cam và quả bóng cùng có hình tròn." },
    { q: "Mây trắng bồng bềnh như …", choices: ["than đen", "bông gòn", "mực tím"], a: 1, explain: "Mây trắng và xốp nhẹ như bông gòn." },
    { q: "Hoa phượng đỏ như …", choices: ["tuyết", "mây trắng", "lửa"], a: 2, explain: "“Đỏ như lửa” là cách so sánh quen thuộc." },
    { q: "Câu “Mắt bé sáng như sao.” là câu có hình ảnh so sánh. Đúng hay sai?", choices: ["Đúng", "Sai"], a: 0, explain: "Mắt bé được so sánh với sao nhờ từ “như”." },
    { q: "Câu “Chú mèo ngủ trong ổ rơm.” là câu có hình ảnh so sánh. Đúng hay sai?", choices: ["Đúng", "Sai"], a: 1, explain: "Câu này chỉ kể chuyện mèo ngủ, không so sánh sự vật nào." },
    { q: "Trong câu “Bé hát hay như chim.”, bé được so sánh với gì? (gõ 1 từ)", answer: "chim", alts: ["con chim", "chim hót"], explain: "Bé hát hay được so sánh với chim hót." },
    { q: "Câu nào so sánh hợp lí?", choices: ["Tuyết trắng như than.", "Màn đêm đen như mực.", "Nắng chang chang như nước đá."], a: 1, explain: "Đêm tối và mực cùng có màu đen." },
    { q: "Trong câu “Bé nhẹ như lông chim.”, từ nào chỉ đặc điểm được đem ra so sánh?", choices: ["bé", "lông chim", "nhẹ"], a: 2, explain: "Bé và lông chim giống nhau ở đặc điểm “nhẹ”." },
    { q: "Trong câu so sánh “Cô giáo hiền như mẹ.”, có thể thay từ “như” bằng từ nào?", choices: ["vì", "giống như", "nhưng"], a: 1, explain: "“Như” và “giống như” đều dùng để so sánh." },
    { q: "Sắp xếp các từ thành câu so sánh đúng: tròn / như / Mặt trăng / chiếc đĩa", choices: ["Như mặt trăng tròn chiếc đĩa.", "Mặt trăng tròn như chiếc đĩa.", "Tròn như chiếc đĩa mặt trăng."], a: 1, explain: "Câu đúng là “Mặt trăng tròn như chiếc đĩa.”." },
    { q: "Điền một từ vào câu so sánh: Trắng như … (gõ 1 từ)", answer: "tuyết", alts: ["bông", "bột", "ngà", "trứng gà bóc"], explain: "“Trắng như tuyết” là cách so sánh quen thuộc." }
  ]);

  /* Thành ngữ, tục ngữ, ca dao */
  EXT.items("vi", 2, "thanh-ngu-tuc-ngu", [
    { q: "Điền từ: Gần mực thì đen, gần đèn thì …", choices: ["tối", "rạng", "mờ"], a: 1, explain: "Câu tục ngữ là “Gần mực thì đen, gần đèn thì rạng”, khuyên ta chọn bạn tốt mà chơi." },
    { q: "Điền từ: Chị ngã em …", choices: ["cười", "chạy", "nâng"], a: 2, explain: "Câu tục ngữ là “Chị ngã em nâng”, chỉ anh chị em thương yêu, giúp đỡ nhau." },
    { q: "Điền từ: Một con ngựa đau, cả tàu bỏ …", choices: ["cỏ", "chạy", "ăn"], a: 0, explain: "Câu tục ngữ là “Một con ngựa đau, cả tàu bỏ cỏ”, nói về sự đồng cảm, chia sẻ." },
    { q: "Điền từ: Anh em như thể tay …", choices: ["tai", "mắt", "chân"], a: 2, explain: "Câu tục ngữ là “Anh em như thể tay chân”, nói anh em gắn bó như tay với chân." },
    { q: "Điền từ: Nước chảy đá …", choices: ["vỡ", "mòn", "đầy"], a: 1, explain: "Câu tục ngữ là “Nước chảy đá mòn”, nói kiên trì thì việc khó cũng thành." },
    { q: "Câu “Lời chào cao hơn mâm cỗ.” khuyên em điều gì?", choices: ["Nên ăn mâm cỗ thật nhiều", "Biết chào hỏi lễ phép là rất quan trọng", "Phải chào thật to"], a: 1, explain: "Lời chào lễ phép được coi trọng hơn cả mâm cỗ." },
    { q: "Thành ngữ “Chia ngọt sẻ bùi” nói về điều gì?", choices: ["Chỉ nên ăn đồ ngọt", "Không bao giờ chia quà", "Cùng nhau chia sẻ vui buồn, sướng khổ"], a: 2, explain: "“Chia ngọt sẻ bùi” là cùng nhau chia sẻ cả lúc vui lẫn lúc khó khăn." },
    { q: "Câu nào khuyên em cố gắng, kiên trì?", choices: ["Lá lành đùm lá rách.", "Nước chảy đá mòn.", "Uống nước nhớ nguồn."], a: 1, explain: "“Nước chảy đá mòn” khuyên ta kiên trì." },
    { q: "Câu “Anh em như thể tay chân.” khuyên anh chị em thương yêu, gắn bó với nhau. Đúng hay sai?", choices: ["Đúng", "Sai"], a: 0, explain: "Anh em như tay với chân, luôn gắn bó, không tách rời." },
    { q: "Điền từ vào thành ngữ: Hiền như … (gõ 1 từ)", answer: "bụt", alts: ["ông bụt", "Bụt", "but"], explain: "Thành ngữ “Hiền như bụt” chỉ người rất hiền lành." },
    { q: "Điền từ: Ở hiền gặp … (gõ 1 từ)", answer: "lành", alts: ["lanh"], explain: "Câu tục ngữ là “Ở hiền gặp lành”, nghĩa là sống tốt sẽ gặp điều tốt." },
    { q: "Câu “Một điều nhịn, chín điều lành.” khuyên em điều gì?", choices: ["Biết nhường nhịn thì mọi chuyện sẽ êm đẹp", "Phải ăn đủ chín bữa", "Không được nói chuyện"], a: 0, explain: "Nhường nhịn giúp tránh cãi nhau, mọi việc êm đẹp." }
  ]);

