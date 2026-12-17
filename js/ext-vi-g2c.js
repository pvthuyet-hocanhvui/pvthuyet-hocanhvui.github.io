/* Tiếng Việt lớp 2: bổ sung Đọc hiểu */
EXT.passages("vi", 2, "doc-hieu", [
  { title: "Đôi bạn thỏ", text: "Thỏ Trắng và Thỏ Nâu sống cạnh nhau trong một khu vườn. Một buổi sáng, Thỏ Nâu bị đau chân nên không đi hái cà rốt được. Thỏ Trắng liền hái cà rốt mang sang cho bạn. Thỏ Nâu cảm động nói: “Cảm ơn cậu nhiều lắm!” Thỏ Trắng cười đáp: “Bạn bè phải giúp đỡ nhau chứ.” Mấy hôm sau chân khỏi, Thỏ Nâu đem tặng bạn một giỏ dâu chín.", qs: [
    { q: "Vì sao Thỏ Nâu không đi hái cà rốt được?", choices: ["Vì trời mưa", "Vì Thỏ Nâu bị đau chân", "Vì Thỏ Nâu không thích cà rốt"], a: 1, explain: "Thỏ Nâu bị đau chân nên không đi hái được." },
    { q: "Thỏ Trắng đã làm gì giúp bạn?", choices: ["Hái cà rốt mang sang cho bạn", "Cõng bạn đi chơi", "Kể chuyện cho bạn nghe"], a: 0, explain: "Thỏ Trắng hái cà rốt mang sang cho Thỏ Nâu." },
    { q: "Khi chân khỏi, Thỏ Nâu tặng Thỏ Trắng cái gì? (gõ 1 từ)", answer: "dâu", alts: ["dâu chín", "giỏ dâu", "một giỏ dâu chín", "dau"], explain: "Thỏ Nâu tặng bạn một giỏ dâu chín." },
    { q: "Câu chuyện khuyên chúng ta điều gì?", choices: ["Nên ăn nhiều rau củ", "Nên giúp đỡ bạn bè", "Nên ở nhà một mình"], a: 1, explain: "Thỏ Trắng nói: bạn bè phải giúp đỡ nhau." }
  ]},
  { title: "Buổi sáng trên bãi biển", text: "Sáng sớm, mặt trời nhô lên từ mặt biển như quả cầu lửa. Sóng biển vỗ nhẹ vào bờ cát trắng. Những chú cua nhỏ bò lăn tăn trên cát. Từ xa, các bác ngư dân chèo thuyền trở về với những mẻ cá đầy khoang. Bọn trẻ chạy ra bờ biển nhặt vỏ sò. Ai cũng vui vẻ đón một ngày mới.", qs: [
    { q: "Mặt trời lúc sáng sớm được tả giống cái gì?", choices: ["Quả bóng bay", "Quả cầu lửa", "Chiếc đĩa bạc"], a: 1, explain: "Mặt trời nhô lên như quả cầu lửa." },
    { q: "Các bác ngư dân đang làm gì?", choices: ["Chèo thuyền trở về với mẻ cá đầy", "Ngủ trên bãi cát", "Xây lâu đài cát"], a: 0, explain: "Các bác chèo thuyền trở về với những mẻ cá đầy khoang." },
    { q: "Bọn trẻ ra bờ biển để làm gì?", choices: ["Đi học", "Nhặt vỏ sò", "Bắt cá"], a: 1, explain: "Bọn trẻ chạy ra bờ biển nhặt vỏ sò." },
    { q: "Từ nào trong bài chỉ màu của bãi cát? (gõ 1 từ)", answer: "trắng", alts: ["cát trắng", "trang"], explain: "Bài viết “bờ cát trắng”." }
  ]},
  { title: "Bà kể chuyện", text: "Tối nào em cũng ngồi bên bà nghe bà kể chuyện cổ tích. Giọng bà ấm áp và chậm rãi. Em thích nhất chuyện Tấm Cám vì Tấm hiền lành nên được Bụt giúp đỡ. Nghe xong, em thường ngủ thiếp đi lúc nào không biết. Bà nhẹ nhàng đắp chăn cho em. Em yêu bà nhiều lắm.", qs: [
    { q: "Em nghe bà kể chuyện vào lúc nào?", choices: ["Buổi sáng", "Buổi trưa", "Buổi tối"], a: 2, explain: "Bài viết: “Tối nào em cũng ngồi bên bà…”." },
    { q: "Vì sao em thích chuyện Tấm Cám?", choices: ["Vì Tấm hiền lành nên được Bụt giúp đỡ", "Vì chuyện rất ngắn", "Vì Cám xinh đẹp"], a: 0, explain: "Em thích vì Tấm hiền lành nên được Bụt giúp đỡ." },
    { q: "Giọng bà kể được tả như thế nào?", choices: ["Hét to và nhanh", "Ấm áp và chậm rãi", "Nhỏ xíu khó nghe"], a: 1, explain: "Giọng bà ấm áp và chậm rãi." },
    { q: "Sau khi em ngủ thiếp đi, bà làm gì? (gõ 2–3 từ)", answer: "đắp chăn", alts: ["đắp chăn cho em", "dap chan", "nhẹ nhàng đắp chăn cho em"], explain: "Bà nhẹ nhàng đắp chăn cho em." }
  ]}
]);

/* Đọc hiểu nâng cao */
EXT.passages("vi", 2, "doc-hieu-nang-cao", [
  { title: "Con quạ khôn ngoan", text: "Ngày xưa, có một con quạ khát nước lắm. Quạ bay mãi mới tìm thấy một cái bình có chút nước ở đáy. Cổ bình cao, mỏ quạ không thò tới được. Quạ suy nghĩ một lúc rồi nhặt từng viên sỏi thả vào bình. Nước dâng lên dần dần. Cuối cùng, quạ uống được nước mát và bay đi. Nhờ biết suy nghĩ, quạ đã vượt qua khó khăn.", qs: [
    { q: "Vì sao quạ không uống được nước ngay?", choices: ["Vì nước bẩn", "Vì nước ở đáy bình, cổ bình cao, mỏ quạ không tới được", "Vì quạ không khát"], a: 1, explain: "Nước ở đáy bình, cổ bình cao nên mỏ quạ không thò tới." },
    { q: "Quạ thả viên sỏi vào bình để làm gì?", choices: ["Để nước dâng lên", "Để trang trí bình", "Để làm nước nguội đi"], a: 0, explain: "Sỏi chiếm chỗ làm nước dâng lên dần." },
    { q: "Câu chuyện khen quạ điều gì?", choices: ["Bay nhanh", "Biết suy nghĩ tìm cách vượt khó", "Hát hay"], a: 1, explain: "Nhờ biết suy nghĩ, quạ đã vượt qua khó khăn." },
    { q: "Từ nào trong bài có nghĩa gần giống “ngẫm nghĩ”? (gõ 1 từ)", answer: "suy nghĩ", alts: ["suy nghi"], explain: "“Suy nghĩ” cùng nghĩa với “ngẫm nghĩ”." }
  ]},
  { title: "Chiếc áo của Lan", text: "Mùa đông đến, mẹ mua cho Lan một chiếc áo len màu đỏ rất đẹp. Lan mặc áo đến lớp và thấy ấm áp hẳn. Giờ ra chơi, Lan để ý bạn Hoa chỉ mặc chiếc áo mỏng, người run run vì lạnh. Lan nhớ ở nhà còn một chiếc áo khoác cũ mà mình ít mặc. Hôm sau, Lan mang áo cho Hoa. Hoa vui lắm, còn Lan thấy lòng ấm hơn cả khi mặc áo len.", qs: [
    { q: "Vì sao Hoa run run?", choices: ["Vì Hoa sợ", "Vì Hoa mặc áo mỏng nên bị lạnh", "Vì Hoa vừa chạy xong"], a: 1, explain: "Hoa chỉ mặc áo mỏng nên lạnh." },
    { q: "Lan đã làm gì để giúp Hoa?", choices: ["Cho Hoa mượn chiếc áo len đỏ đang mặc", "Mang chiếc áo khoác cũ ở nhà cho Hoa", "Bảo Hoa về nhà"], a: 1, explain: "Hôm sau Lan mang áo khoác cũ cho Hoa." },
    { q: "Câu “Lan thấy lòng ấm hơn cả khi mặc áo len” cho biết điều gì?", choices: ["Áo len của Lan rất mỏng", "Lan vui vì đã giúp được bạn", "Trời đã hết lạnh"], a: 1, explain: "“Ấm lòng” là niềm vui khi giúp đỡ người khác." },
    { q: "Chiếc áo len của Lan có màu gì? (gõ 1 từ)", answer: "đỏ", alts: ["màu đỏ", "do"], explain: "Mẹ mua cho Lan chiếc áo len màu đỏ." }
  ]},
  { title: "Cây xương rồng trong sa mạc", text: "Sa mạc rất nóng và hầu như không có mưa. Thế nhưng cây xương rồng vẫn sống khỏe mạnh. Thân cây mọng nước nên có thể trữ nước trong nhiều ngày. Lá cây biến thành gai nhọn để ít bị mất nước và để các con vật không ăn được. Khi hiếm hoi có mưa, rễ xương rồng hút nước thật nhanh. Xương rồng cho em thấy: biết thích nghi thì sống được ở mọi nơi.", qs: [
    { q: "Vì sao xương rồng sống được trong sa mạc?", choices: ["Vì có nhiều mưa", "Vì thân trữ được nước", "Vì được người tưới mỗi ngày"], a: 1, explain: "Thân mọng nước nên trữ nước được nhiều ngày." },
    { q: "Lá của xương rồng biến thành gì?", choices: ["Hoa", "Gai nhọn", "Quả"], a: 1, explain: "Lá biến thành gai nhọn." },
    { q: "Gai của xương rồng có ích lợi gì?", choices: ["Giúp ít mất nước và tránh bị con vật ăn", "Giúp cây bay xa", "Giúp cây có màu đẹp"], a: 0, explain: "Gai giúp ít mất nước và con vật không ăn được." },
    { q: "Từ “hiếm hoi” trong bài gần nghĩa với từ nào?", choices: ["Rất ít", "Rất nhiều", "Rất lớn"], a: 0, explain: "“Hiếm hoi” nghĩa là rất ít khi có." }
  ]}
]);

/* Tập làm văn */
EXT.prompts("vi", 2, "tap-lam-van", [
  { title: "Giới thiệu một người bạn", ask: "Em hãy viết 4–5 câu giới thiệu về một người bạn thân của em.", tips: ["Nói tên bạn và bạn học cùng lớp với em.", "Nói bạn có điểm gì đáng yêu: dáng vẻ, tính nết.", "Nói em và bạn thường làm gì cùng nhau."], outline: ["Tên bạn, học cùng lớp.", "Dáng vẻ hoặc tính nết của bạn.", "Những việc em và bạn làm cùng nhau.", "Tình cảm của em với bạn."], sample: "Bạn thân của em tên là Minh, học cùng lớp với em. Minh có khuôn mặt tròn và đôi mắt sáng. Bạn rất vui tính và luôn giúp đỡ mọi người. Giờ ra chơi, em và Minh thường chơi đá cầu với nhau. Em rất quý bạn Minh." },
  { title: "Giới thiệu gia đình em", ask: "Em hãy viết 4–5 câu giới thiệu về gia đình em.", tips: ["Nói gia đình em có mấy người, đó là những ai.", "Nói công việc hoặc điều em thích ở mỗi người.", "Nói tình cảm của em với gia đình."], outline: ["Gia đình em có mấy người.", "Từng người trong gia đình làm gì.", "Cả nhà thường làm gì cùng nhau.", "Tình cảm của em."], sample: "Gia đình em có bốn người: bố, mẹ, em trai và em. Bố em là bác sĩ, mẹ em là cô giáo. Em trai em còn nhỏ, rất hay cười. Buổi tối, cả nhà quây quần ăn cơm và trò chuyện vui vẻ. Em rất yêu gia đình của em." },
  { title: "Viết thiệp chúc mừng", ask: "Em hãy viết 4–5 câu chúc mừng sinh nhật bà (hoặc một người thân của em).", tips: ["Bắt đầu bằng lời chào và lời chúc mừng sinh nhật.", "Viết lời chúc tốt đẹp: sức khỏe, niềm vui.", "Kết thúc bằng lời hứa hoặc tình cảm của em."], outline: ["Lời chào người nhận.", "Lời chúc mừng sinh nhật.", "Những điều tốt đẹp em mong ước.", "Lời hứa và tình cảm của em."], sample: "Bà kính yêu của cháu! Hôm nay là sinh nhật bà, cháu xin chúc bà luôn mạnh khỏe và sống lâu bên con cháu. Cháu hứa sẽ ngoan ngoãn, chăm chỉ học tập để bà vui lòng. Cháu yêu bà rất nhiều." }
]);

/* Tập làm văn nâng cao */
EXT.prompts("vi", 2, "tap-lam-van-nang-cao", [
  { title: "Tả cảnh một buổi chiều ở nhà", ask: "Em hãy viết đoạn văn 6–8 câu tả cảnh buổi chiều ở nơi em sống.", tips: ["Tả màu sắc của bầu trời, ánh nắng.", "Tả âm thanh và hoạt động của mọi người.", "Dùng từ láy và hình ảnh so sánh, nói cảm xúc của em."], outline: ["Giới thiệu buổi chiều.", "Bầu trời, ánh nắng.", "Mọi người và các con vật đang làm gì.", "Cảm nghĩ của em."], sample: "Buổi chiều ở quê em thật yên bình. Ánh nắng vàng nhạt trải dài trên mái nhà và vườn cây. Bầu trời trong xanh, thỉnh thoảng có vài đám mây trắng như bông. Các bác nông dân đang thong thả dắt trâu về làng. Lũ trẻ chạy nhảy, cười nói rộn ràng ngoài sân. Từ bếp, mùi cơm chín thơm lừng bay ra. Em rất thích những buổi chiều như thế." },
  { title: "Kể chuyện theo tranh: Bạn nhỏ làm rơi đồ", ask: "Tranh 1: Hà đi học, chiếc hộp bút rơi xuống đất. Tranh 2: Bạn Tuấn nhìn thấy và nhặt lên. Tranh 3: Tuấn chạy theo đưa lại hộp bút cho Hà. Tranh 4: Hà cảm ơn, hai bạn cùng đi học. Em hãy kể lại câu chuyện bằng 5–6 câu.", tips: ["Kể theo thứ tự các bức tranh.", "Nói rõ việc làm và lời nói của các nhân vật.", "Kết thúc bằng bài học về sự tốt bụng."], outline: ["Hà làm rơi hộp bút.", "Tuấn nhặt được.", "Tuấn đưa lại cho Hà.", "Hà cảm ơn, hai bạn đi cùng nhau."], sample: "Sáng nay, Hà vội vã đến trường nên làm rơi chiếc hộp bút xuống đường mà không biết. Tuấn đi phía sau nhìn thấy liền nhặt lên. Tuấn chạy theo gọi: “Hà ơi, bạn làm rơi hộp bút này!” Hà quay lại, mừng rỡ cảm ơn Tuấn. Hai bạn cùng nhau vui vẻ đến lớp. Em thấy Tuấn là người bạn tốt bụng và trung thực." },
  { title: "Tả một loài hoa em thích", ask: "Em hãy viết đoạn văn 6–8 câu tả một loài hoa mà em thích.", tips: ["Tả màu sắc, hình dáng cánh hoa và hương thơm.", "Tả cả lá, cành và cách hoa nở.", "Nói ích lợi của hoa và tình cảm của em."], outline: ["Giới thiệu loài hoa, nơi em thấy.", "Cánh hoa, màu sắc, hương thơm.", "Lá, cành, cuống hoa.", "Ích lợi và tình cảm của em."], sample: "Em thích nhất hoa hồng trong vườn nhà bà. Những cánh hoa mềm mại xếp thành nhiều lớp, đỏ thắm như nhung. Hương hoa thơm dịu nhẹ, bay khắp sân. Cành hồng có nhiều gai nhọn để bảo vệ hoa. Lá hồng xanh mướt, mép lá có răng cưa nhỏ. Mỗi sáng, em cùng bà tưới nước cho hoa. Hoa hồng làm khu vườn của bà đẹp hơn rất nhiều." }
]);

