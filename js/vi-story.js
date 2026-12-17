/* Xem tranh kể chuyện (Tiếng Việt lớp 1–5): tranh minh hoạ bằng biểu tượng, gợi ý từng tranh, kể bằng lời hoặc viết,
 * kiểm tra các ý chính và bài mẫu. Bám yêu cầu "Nói và nghe – Kể chuyện" của chương trình GDPT 2018:
 *  lớp 1–2 kể theo tranh (2–5 câu), lớp 3 kể lại đoạn/câu chuyện, lớp 4–5 kể lại truyện đã học và kể chuyện sáng tạo. */
(function () {
const { h, shuffle } = EN;

// panel: { e: biểu tượng tranh, q: câu hỏi gợi ý, w: từ gợi ý, k: từ khoá để kiểm tra ý (mặc định = w) }
const P = (e, q, w, k) => ({ e, q, w, k: k || w });

const TIPS = {
  1: ["Mỗi tranh em nói 1 câu.", "Câu đầu viết hoa, cuối câu có dấu chấm.", "Nói ai đang làm gì."],
  2: ["Kể theo thứ tự các tranh: Đầu tiên, Sau đó, Cuối cùng.", "Nói rõ ai, ở đâu, làm gì.", "Mỗi tranh kể 1–2 câu."],
  3: ["Kể đúng thứ tự, mỗi tranh 1–2 câu.", "Thêm lời nói hoặc cảm xúc của nhân vật.", "Dùng từ nối: rồi, sau đó, đến lúc, cuối cùng."],
  4: ["Chia thành mở đầu – diễn biến – kết thúc.", "Dùng lời thoại và từ ngữ gợi tả, gợi cảm.", "Nêu ý nghĩa hoặc bài học em rút ra."],
  5: ["Xác định nhân vật, thời gian, địa điểm, sự việc chính.", "Có thể thêm lời thoại, miêu tả và suy nghĩ của nhân vật.", "Kết bằng bài học hoặc cảm nghĩ của em."]
};

const STORIES = {
  1: [
    { title: "Chú thỏ và củ cà rốt", ask: "Em hãy nhìn 3 bức tranh và kể lại câu chuyện.", panels: [
      P("🐰🌳", "Chú thỏ đang ở đâu? Thỏ làm gì?", ["chú thỏ", "vườn", "đi dạo"], ["thỏ"]),
      P("🥕✨", "Thỏ nhìn thấy gì?", ["củ cà rốt", "to", "đỏ"], ["cà rốt"]),
      P("🐰😋", "Thỏ làm gì với củ cà rốt? Thỏ thấy thế nào?", ["ăn", "ngon", "vui"], ["ăn", "ngon", "vui"])],
      sample: "Chú thỏ đi dạo trong vườn. Thỏ nhìn thấy một củ cà rốt to và đỏ. Thỏ ăn cà rốt và thấy rất ngon." },
    { title: "Bạn Lan tưới cây", ask: "Em hãy nhìn 3 bức tranh và kể lại câu chuyện.", panels: [
      P("👧🪴", "Bạn nhỏ tên là gì? Bạn đang cầm gì?", ["bạn Lan", "bình nước", "cây"], ["lan", "bạn", "cây"]),
      P("💧🌱", "Bạn Lan làm gì với cái cây?", ["tưới nước", "cây nhỏ"], ["tưới", "nước"]),
      P("🌸😊", "Cái cây ra sao? Bạn Lan thấy thế nào?", ["nở hoa", "đẹp", "vui"], ["hoa", "vui", "đẹp"])],
      sample: "Bạn Lan cầm bình nước ra vườn. Lan tưới nước cho cây nhỏ. Cây nở hoa đẹp, Lan rất vui." },
    { title: "Chú gà con đi lạc", ask: "Em hãy nhìn 3 bức tranh và kể lại câu chuyện.", panels: [
      P("🐥🌾", "Gà con đang làm gì? Ở đâu?", ["gà con", "chơi", "bãi cỏ"], ["gà con", "chơi"]),
      P("🐥😢", "Gà con lạc mẹ. Gà con thấy thế nào?", ["lạc mẹ", "sợ", "khóc"], ["lạc", "khóc", "sợ"]),
      P("🐔🐥💕", "Ai đến tìm gà con? Gà con thấy thế nào?", ["gà mẹ", "tìm thấy", "vui"], ["mẹ", "tìm", "vui"])],
      sample: "Gà con chơi trên bãi cỏ. Gà con lạc mẹ nên sợ và khóc. Gà mẹ tìm thấy gà con, hai mẹ con rất vui." },
    { title: "Bé giúp mẹ", ask: "Em hãy nhìn 3 bức tranh và kể lại câu chuyện.", panels: [
      P("🧹🏠", "Mẹ đang làm gì? Bé nhìn thấy gì?", ["mẹ", "quét nhà", "bận"], ["mẹ", "quét"]),
      P("👧🧺", "Bé làm gì để giúp mẹ?", ["bé", "xếp đồ", "giúp mẹ"], ["giúp", "bé"]),
      P("👩👧🤗", "Mẹ nói gì với bé? Bé thấy thế nào?", ["khen", "ôm", "vui"], ["khen", "vui", "ôm"])],
      sample: "Mẹ đang quét nhà. Bé xếp đồ chơi giúp mẹ. Mẹ khen bé ngoan, bé rất vui." }
  ],
  2: [
    { title: "Đi chợ cùng bà", ask: "Em hãy nhìn 4 bức tranh và kể lại câu chuyện bằng 4–5 câu.", panels: [
      P("👵👦🛒", "Bà và cháu đi đâu? Vào lúc nào?", ["buổi sáng", "đi chợ", "bà", "cháu"], ["bà", "chợ"]),
      P("🥬🍎🐟", "Ở chợ có những gì?", ["rau", "trái cây", "cá", "đông vui"], ["rau", "cá", "trái cây"]),
      P("👵🧺", "Bà mua những gì? Cháu giúp bà việc gì?", ["mua", "xách giúp", "giỏ"], ["mua", "xách", "giúp"]),
      P("🏠😊", "Về đến nhà, bà nói gì với cháu?", ["khen", "ngoan", "vui"], ["khen", "ngoan", "vui"])],
      sample: "Sáng chủ nhật, bà dắt em đi chợ. Chợ rất đông vui, có rau, cá và nhiều trái cây. Bà mua rau và cá, em xách giỏ giúp bà. Về đến nhà, bà khen em ngoan. Em thấy rất vui." },
    { title: "Chiếc ô trong cơn mưa", ask: "Em hãy nhìn 4 bức tranh và kể lại câu chuyện bằng 4–5 câu.", panels: [
      P("🌧️🏫", "Hôm đó trời thế nào? Tan học, các bạn làm gì?", ["mưa to", "tan học"], ["mưa"]),
      P("👦😟", "Bạn Nam gặp chuyện gì?", ["quên mang ô", "đứng chờ", "lo lắng"], ["ô", "quên", "chờ"]),
      P("👧☂️", "Ai đến giúp Nam? Bạn ấy làm gì?", ["bạn Mai", "che ô", "cùng đi"], ["mai", "ô", "che"]),
      P("👦👧😊", "Nam nói gì với Mai?", ["cảm ơn", "vui", "bạn tốt"], ["cảm ơn", "vui"])],
      sample: "Chiều đó trời mưa to. Tan học, Nam quên mang ô nên đứng chờ ở cổng trường. Mai thấy vậy liền che ô cho Nam đi cùng. Nam cảm ơn Mai và thấy rất vui. Em hiểu bạn bè cần giúp đỡ nhau." },
    { title: "Trồng cây ở trường", ask: "Em hãy nhìn 4 bức tranh và kể lại câu chuyện bằng 4–5 câu.", panels: [
      P("👩‍🏫🌳", "Cô giáo nói gì với cả lớp?", ["cô giáo", "trồng cây", "sân trường"], ["cô", "trồng"]),
      P("⛏️🌱", "Các bạn làm gì? Mỗi bạn làm việc gì?", ["đào hố", "đặt cây", "lấp đất"], ["đào", "đất", "cây"]),
      P("🚿🌿", "Sau khi trồng xong, các bạn làm gì?", ["tưới nước", "chăm sóc"], ["tưới", "nước"]),
      P("🌳🐦", "Mấy tháng sau, cái cây ra sao?", ["lớn", "xanh tốt", "chim về"], ["lớn", "xanh", "chim"])],
      sample: "Cô giáo cho lớp em trồng cây ở sân trường. Các bạn đào hố, đặt cây rồi lấp đất. Chúng em tưới nước cho cây mỗi ngày. Mấy tháng sau, cây lớn và xanh tốt, chim về hót líu lo." },
    { title: "Bạn Hoa bị ngã", ask: "Em hãy nhìn 4 bức tranh và kể lại câu chuyện bằng 4–5 câu.", panels: [
      P("🏃‍♀️🛝", "Giờ ra chơi, Hoa đang làm gì?", ["ra chơi", "chạy", "sân trường"], ["hoa", "chạy", "chơi"]),
      P("😣🩹", "Chuyện gì xảy ra với Hoa?", ["bị ngã", "đau", "chảy máu"], ["ngã", "đau"]),
      P("🧒🧒🤝", "Các bạn làm gì giúp Hoa?", ["đỡ dậy", "đưa đến phòng y tế"], ["đỡ", "giúp", "y tế"]),
      P("👩‍⚕️😊", "Cuối cùng Hoa thế nào?", ["băng vết thương", "hết đau", "cảm ơn"], ["cảm ơn", "băng", "đỡ"])],
      sample: "Giờ ra chơi, Hoa chạy trên sân trường. Bỗng Hoa bị ngã và đau lắm. Các bạn vội đỡ Hoa dậy và đưa bạn đến phòng y tế. Cô y tế băng vết thương cho Hoa. Hoa cảm ơn các bạn." }
  ],
  3: [
    { title: "Chú mèo trên cây", ask: "Em hãy nhìn 4 bức tranh và kể lại câu chuyện bằng 5–6 câu, có lời nói của nhân vật.", panels: [
      P("🐱🌳", "Chú mèo đang ở đâu? Vì sao mèo không xuống được?", ["mèo con", "leo lên cây", "không xuống được"], ["mèo", "cây"]),
      P("👦👧😟", "Hai bạn nhỏ nhìn thấy gì? Các bạn nói gì với nhau?", ["kêu meo meo", "lo lắng", "tìm cách giúp"], ["kêu", "lo", "giúp"]),
      P("🪜👦", "Các bạn nghĩ ra cách gì để cứu mèo?", ["mượn thang", "leo lên", "ẵm mèo"], ["thang", "leo", "ẵm"]),
      P("🐱💕👧", "Chú mèo được cứu. Các bạn và mèo thế nào?", ["an toàn", "cọ đầu", "vui mừng"], ["an toàn", "vui", "cảm ơn"])],
      sample: "Một buổi chiều, em và Nam thấy chú mèo con kêu meo meo trên cây. Mèo sợ quá nên không dám xuống. Nam lo lắng nói: “Mình phải cứu nó!”. Em chạy đi mượn chiếc thang của bác hàng xóm. Nam leo lên ẵm mèo xuống thật cẩn thận. Chú mèo cọ đầu vào tay chúng em như muốn cảm ơn, ai cũng vui mừng." },
    { title: "Bạn Nam nhận lỗi", ask: "Em hãy nhìn 4 bức tranh và kể lại câu chuyện bằng 5–6 câu, có lời nói của nhân vật.", panels: [
      P("⚽🏫", "Giờ ra chơi, Nam làm gì?", ["đá bóng", "sân trường", "vui chơi"], ["bóng", "đá"]),
      P("⚽💥🪟", "Chuyện gì xảy ra với quả bóng?", ["bay vào lớp", "làm vỡ kính"], ["vỡ", "kính", "cửa sổ"]),
      P("👦😰👩‍🏫", "Nam nghĩ gì? Nam làm gì?", ["sợ", "nhận lỗi", "đến gặp cô"], ["cô", "nhận", "lỗi"]),
      P("👩‍🏫👦🙂", "Cô giáo nói gì? Nam cảm thấy thế nào?", ["khen trung thực", "hứa", "nhẹ nhõm"], ["khen", "trung thực", "hứa"])],
      sample: "Giờ ra chơi, Nam đá bóng ở sân trường. Quả bóng bay vào lớp làm vỡ kính cửa sổ. Nam rất sợ nhưng đã đến gặp cô giáo và nói: “Thưa cô, em xin lỗi vì làm vỡ kính ạ.” Cô khen Nam trung thực. Nam hứa sẽ cẩn thận hơn và thấy lòng nhẹ nhõm." },
    { title: "Ngày hội đọc sách", ask: "Em hãy nhìn 4 bức tranh và kể lại câu chuyện bằng 5–6 câu.", panels: [
      P("🏫🎈", "Sân trường hôm đó có gì đặc biệt?", ["ngày hội", "bóng bay", "trang trí"], ["hội", "bóng bay"]),
      P("📚👧", "Các bạn làm gì ở các gian hàng sách?", ["đọc sách", "mượn sách", "chọn truyện"], ["đọc", "sách"]),
      P("🎤👦", "Một bạn lên sân khấu làm gì?", ["kể chuyện", "vỗ tay", "hồi hộp"], ["kể", "vỗ tay"]),
      P("🏆😊", "Cuối buổi, em cảm thấy thế nào?", ["được thưởng", "thích đọc sách", "mong lần sau"], ["thích", "vui", "thưởng"])],
      sample: "Sáng thứ sáu, trường em tổ chức ngày hội đọc sách. Sân trường được trang trí bằng bóng bay sặc sỡ. Chúng em chọn truyện và ngồi đọc ở các gian hàng sách. Bạn Nam lên sân khấu kể chuyện, cả trường vỗ tay vang dội. Em rất thích đọc sách và mong ngày hội sẽ được tổ chức mỗi năm." },
    { title: "Lạc đường", ask: "Em hãy nhìn 4 bức tranh và kể lại câu chuyện bằng 5–6 câu.", panels: [
      P("🛍️👧", "Bé Lan đi đâu cùng mẹ? Chuyện gì xảy ra?", ["đi siêu thị", "mải xem", "lạc mẹ"], ["lạc", "siêu thị"]),
      P("😢❓", "Lan cảm thấy thế nào? Lan làm gì?", ["sợ", "khóc", "đứng yên"], ["sợ", "khóc"]),
      P("👮‍♂️👧", "Ai đến giúp Lan?", ["chú bảo vệ", "hỏi tên", "gọi loa"], ["chú", "bảo vệ", "loa"]),
      P("👩👧🤗", "Cuối cùng chuyện gì xảy ra?", ["mẹ chạy đến", "ôm", "cảm ơn chú"], ["mẹ", "cảm ơn", "ôm"])],
      sample: "Chủ nhật, Lan đi siêu thị cùng mẹ. Mải xem đồ chơi, Lan lạc mất mẹ. Lan sợ quá nên khóc. Một chú bảo vệ đến hỏi tên rồi thông báo qua loa. Mẹ chạy đến ôm chặt Lan, còn Lan nói lời cảm ơn chú bảo vệ." }
  ],
  4: [
    { title: "Thánh Gióng", ask: "Em hãy nhìn tranh và kể lại truyền thuyết Thánh Gióng bằng lời của em.", panels: [
      P("👩‍🦳👣", "Bà mẹ ra đồng thấy điều gì lạ? Sau đó chuyện gì xảy ra?", ["vết chân to", "ướm thử", "mang thai"], ["vết chân", "mang thai", "ướm"]),
      P("👶🗣️", "Cậu bé lên ba tuổi vẫn chưa biết nói. Khi nghe sứ giả rao, cậu làm gì?", ["giặc Ân", "cất tiếng nói", "xin roi sắt, ngựa sắt"], ["giặc", "tiếng", "ngựa sắt"]),
      P("🍚👦📈", "Sau đó cậu bé lớn lên thế nào?", ["ăn nhiều", "lớn nhanh như thổi", "dân làng góp gạo"], ["ăn", "lớn", "gạo"]),
      P("🐎⚔️", "Gióng ra trận đánh giặc thế nào?", ["roi sắt gãy", "nhổ tre", "đánh tan giặc"], ["tre", "đánh", "giặc"]),
      P("⛰️☁️", "Đánh xong giặc, Gióng đi đâu?", ["cởi áo giáp", "bay về trời", "núi Sóc"], ["bay", "trời", "núi"])],
      sample: "Ngày xưa, bà mẹ ra đồng thấy một vết chân rất to, bà ướm thử rồi có thai. Cậu bé sinh ra lên ba tuổi vẫn chưa biết nói. Khi nghe sứ giả rao tìm người tài đánh giặc Ân, cậu bỗng cất tiếng xin roi sắt, ngựa sắt và áo giáp sắt. Cậu ăn rất nhiều và lớn nhanh như thổi. Ra trận, roi sắt gãy, Gióng nhổ tre đánh tan giặc. Đánh xong, Gióng cởi áo giáp bay về trời. Em rất ngưỡng mộ lòng yêu nước của Thánh Gióng." },
    { title: "Sự tích bánh chưng, bánh giầy", ask: "Em hãy nhìn tranh và kể lại truyện Sự tích bánh chưng, bánh giầy.", panels: [
      P("👑🎎", "Vua Hùng muốn làm gì? Nhà vua ra điều kiện gì?", ["chọn người nối ngôi", "món ngon nhất", "dịp Tết"], ["vua", "nối ngôi", "món"]),
      P("🧑‍🍳🍖", "Các lang làm gì? Lang Liêu thì sao?", ["tìm sơn hào hải vị", "nghèo", "buồn"], ["lang liêu", "nghèo", "buồn"]),
      P("🧙‍♂️🌙", "Thần báo mộng cho Lang Liêu điều gì?", ["gạo là quý nhất", "làm bánh"], ["thần", "gạo"]),
      P("🟩⚪", "Lang Liêu làm ra loại bánh nào?", ["bánh chưng vuông", "bánh giầy tròn", "tượng trưng đất và trời"], ["bánh chưng", "bánh giầy", "vuông", "tròn"]),
      P("👑😊", "Vua thấy bánh thế nào? Kết quả ra sao?", ["khen ngon", "truyền ngôi", "Tết làm bánh"], ["vua", "truyền", "ngôi"])],
      sample: "Vua Hùng muốn chọn người nối ngôi nên bảo các lang tìm món ăn ngon nhất vào dịp Tết. Các lang đi tìm sơn hào hải vị, còn Lang Liêu nghèo nên rất buồn. Đêm đó, thần báo mộng rằng gạo là thứ quý nhất. Lang Liêu làm bánh chưng hình vuông tượng trưng cho đất và bánh giầy hình tròn tượng trưng cho trời. Vua nếm thử, khen ngon và truyền ngôi cho Lang Liêu. Từ đó, Tết nào người Việt cũng làm bánh chưng, bánh giầy." },
    { title: "Sơn Tinh – Thủy Tinh", ask: "Em hãy nhìn tranh và kể lại truyện Sơn Tinh – Thủy Tinh.", panels: [
      P("👑👸", "Vua Hùng có con gái tên gì? Nhà vua muốn gì?", ["Mị Nương", "kén rể"], ["mị nương", "kén rể"]),
      P("⛰️🌊", "Hai chàng trai nào đến cầu hôn?", ["Sơn Tinh", "Thủy Tinh", "tài giỏi"], ["sơn tinh", "thủy tinh"]),
      P("🎁🐘", "Vua ra điều kiện gì? Ai đến trước?", ["sính lễ", "đến trước", "Sơn Tinh"], ["sính lễ", "trước"]),
      P("🌊⚡⛈️", "Thủy Tinh tức giận làm gì?", ["dâng nước", "đánh Sơn Tinh", "bão lũ"], ["nước", "đánh", "lũ"]),
      P("⛰️🛡️", "Sơn Tinh đáp lại thế nào? Kết quả ra sao?", ["bốc đồi, dời núi", "nước dâng bao nhiêu núi cao bấy nhiêu", "thắng"], ["núi", "đồi", "thắng"])],
      sample: "Vua Hùng có người con gái xinh đẹp là Mị Nương và muốn kén rể. Sơn Tinh và Thủy Tinh cùng đến cầu hôn. Vua ra điều kiện ai mang sính lễ đến trước thì được cưới, và Sơn Tinh đến trước. Thủy Tinh tức giận, dâng nước đánh Sơn Tinh. Sơn Tinh bốc đồi, dời núi, nước dâng bao nhiêu thì núi cao bấy nhiêu nên đã chiến thắng. Từ đó, năm nào Thủy Tinh cũng dâng nước gây lũ lụt nhưng đều thua." },
    { title: "Chuyến đi bất ngờ", ask: "Em hãy nhìn tranh, kể lại và có thể sáng tạo thêm lời thoại cho nhân vật.", panels: [
      P("🎒🚌", "Cả lớp đi đâu? Bạn nhỏ chuẩn bị gì?", ["dã ngoại", "ba lô", "háo hức"], ["đi", "lớp", "háo hức"]),
      P("🌧️⛺", "Giữa đường, chuyện gì xảy ra?", ["trời đổ mưa", "tìm chỗ trú"], ["mưa", "trú"]),
      P("🏚️🔦", "Nơi trú mưa có gì bất ngờ?", ["ngôi nhà cũ", "phát hiện", "kho báu / bí mật"], ["nhà", "phát hiện", "bí mật", "kho báu"]),
      P("🤝🌈", "Cuối cùng cả lớp làm gì? Em rút ra điều gì?", ["cùng nhau", "cầu vồng", "bài học"], ["cùng", "vui", "bài học"])],
      sample: "Sáng thứ bảy, cả lớp em háo hức lên xe đi dã ngoại. Giữa đường, trời bỗng đổ mưa to nên cả đoàn vội chạy vào trú trong một ngôi nhà cũ. Bạn Nam reo lên: “Nhìn kìa, có một chiếc hộp trong góc!”. Hóa ra đó là hộp đồ chơi của những em nhỏ ngày xưa. Mưa tạnh, cầu vồng hiện ra, cả lớp cùng nhau chơi trò trốn tìm. Em rút ra rằng điều bất ngờ đôi khi lại mang đến niềm vui." }
  ],
  5: [
    { title: "Cây tre trăm đốt", ask: "Em hãy nhìn tranh và kể lại truyện cổ tích Cây tre trăm đốt, có thể thêm lời thoại.", panels: [
      P("👨‍🌾🏡", "Chàng trai nghèo đến ở nhà phú ông làm gì? Phú ông hứa gì?", ["làm thuê", "ba năm", "gả con gái"], ["ba năm", "gả", "phú ông"]),
      P("😠🎋", "Hết hạn, phú ông bắt chàng làm gì?", ["tìm cây tre trăm đốt", "khó khăn"], ["tre", "trăm đốt"]),
      P("🧙‍♂️✨", "Ai hiện ra giúp chàng? Bụt dạy câu gì?", ["Bụt", "khắc nhập", "dính liền"], ["bụt", "khắc nhập"]),
      P("🎋🤯", "Phú ông bị làm sao khi hô “khắc nhập”?", ["dính chặt vào tre", "van xin", "hứa gả"], ["dính", "van", "hứa"]),
      P("👰🤵🌟", "Kết cục của câu chuyện ra sao?", ["khắc xuất", "đám cưới", "ở hiền gặp lành"], ["khắc xuất", "cưới", "hiền"])],
      sample: "Ngày xưa, có một chàng trai nghèo đến làm thuê cho phú ông. Phú ông hứa sẽ gả con gái nếu chàng làm đủ ba năm. Hết hạn, ông lại bắt chàng tìm cây tre trăm đốt. Chàng ngồi khóc, Bụt hiện lên bảo chặt đủ trăm đốt rồi đọc “khắc nhập”. Các đốt tre dính liền thành một cây. Phú ông chạy ra xem, vừa nghe chàng đọc “khắc nhập” thì bị dính chặt vào tre, đành van xin và hứa gả con. Chàng đọc “khắc xuất”, tre rời ra. Hai người nên vợ nên chồng. Truyện khuyên ta ở hiền gặp lành, kẻ tham lam sẽ bị trừng phạt." },
    { title: "Giữ lời hứa", ask: "Em hãy nhìn tranh và kể lại câu chuyện, có suy nghĩ và lời thoại của nhân vật.", panels: [
      P("📞👦", "Nam hứa điều gì với ai?", ["hứa", "giúp bà", "buổi chiều"], ["hứa", "bà"]),
      P("⚽📣", "Các bạn rủ Nam làm gì? Nam phân vân thế nào?", ["đá bóng", "rủ rê", "phân vân"], ["bóng", "rủ"]),
      P("🤔💭", "Nam suy nghĩ gì rồi quyết định ra sao?", ["nhớ lời hứa", "từ chối", "ở lại"], ["nhớ", "lời hứa", "từ chối"]),
      P("👵👦🍵", "Nam đã giúp bà việc gì? Bà nói gì?", ["quét sân", "tưới rau", "khen"], ["giúp", "khen", "bà"]),
      P("🌅😊", "Cuối cùng, Nam rút ra điều gì?", ["giữ chữ tín", "vui", "tự hào"], ["giữ", "chữ tín", "tự hào"])],
      sample: "Nam đã hứa với bà sẽ giúp bà dọn vườn vào buổi chiều. Đúng lúc đó, các bạn rủ Nam đi đá bóng, Nam phân vân lắm. Cậu chợt nhớ đến lời hứa và nghĩ: “Mình đã hứa thì phải làm.” Nam từ chối các bạn rồi ở lại quét sân, tưới rau cùng bà. Bà xoa đầu khen: “Cháu của bà biết giữ lời!”. Nam thấy vui và tự hào, vì giữ lời hứa là giữ chữ tín." },
    { title: "Bảo vệ khu rừng", ask: "Em hãy nhìn tranh và kể lại câu chuyện bằng lời văn sinh động, nêu cảm nghĩ cuối bài.", panels: [
      P("🌳🦌🐦", "Khu rừng yên bình có những gì?", ["cây xanh", "muông thú", "suối"], ["rừng", "cây", "thú", "chim"]),
      P("🪓🚛", "Điều gì đe dọa khu rừng?", ["chặt cây", "xe gỗ", "cháy rừng"], ["chặt", "phá", "gỗ"]),
      P("😢🐿️", "Muông thú và cây cối ra sao?", ["mất nhà", "xơ xác", "lũ lụt"], ["mất", "buồn", "lũ"]),
      P("🧒🌱🤝", "Các bạn nhỏ và người dân làm gì?", ["trồng cây gây rừng", "tuyên truyền", "bảo vệ"], ["trồng", "bảo vệ"]),
      P("🌳🌈", "Khu rừng sau đó thế nào? Em nghĩ gì?", ["xanh trở lại", "chim về", "trách nhiệm"], ["xanh", "chim", "trách nhiệm"])],
      sample: "Khu rừng nọ xanh mát, muông thú và chim chóc sống bình yên bên con suối trong. Rồi một ngày, những chiếc xe chở gỗ kéo đến, cây bị chặt ngày càng nhiều. Muông thú mất chỗ ở, dòng suối cạn dần, mùa mưa lũ lụt tràn về. Thấy vậy, các bạn học sinh cùng người dân kêu gọi bảo vệ rừng và trồng lại hàng nghìn cây xanh. Vài năm sau, rừng xanh trở lại, tiếng chim hót vang khắp nơi. Em hiểu rằng bảo vệ rừng chính là bảo vệ cuộc sống của chúng ta." },
    { title: "Chú robot đến giúp", ask: "Em hãy nhìn tranh và kể lại câu chuyện sáng tạo này, có thể đổi phần kết theo ý em.", panels: [
      P("📦🤖", "Chuyện bắt đầu thế nào? Món quà bất ngờ là gì?", ["hộp quà", "chú robot", "tò mò"], ["robot", "quà"]),
      P("🤖🧹🍳", "Robot giúp gia đình những việc gì?", ["dọn nhà", "nấu ăn", "chăm chỉ"], ["giúp", "dọn", "nấu"]),
      P("📱😴", "Bạn nhỏ bắt đầu thay đổi thế nào?", ["lười", "nhờ robot làm hộ", "bài tập"], ["lười", "nhờ", "bài"]),
      P("🤖💬", "Robot nói gì với bạn nhỏ?", ["khuyên", "tự làm mới giỏi", "dạy cách làm"], ["khuyên", "tự", "giỏi"]),
      P("🏆😊", "Kết thúc câu chuyện, bạn nhỏ rút ra điều gì?", ["chăm chỉ", "máy móc giúp ích", "cảm ơn robot"], ["chăm", "cảm ơn", "tự học"])],
      sample: "Hôm sinh nhật, bố tặng em một chú robot đựng trong chiếc hộp lớn. Robot giúp cả nhà dọn dẹp và nấu ăn rất chăm chỉ. Dần dần, em trở nên lười biếng và nhờ robot làm hộ cả bài tập. Robot dịu dàng khuyên: “Mình có thể chỉ cách, nhưng bạn phải tự làm mới giỏi được.” Em xấu hổ và nghe lời, từ đó tự học chăm chỉ hơn. Em hiểu rằng máy móc chỉ giúp ích, còn thành quả phải do chính mình tạo nên." }
  ]
};

/* ----- Kiểm tra các ý đã kể ----- */
const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase();
const cover = (text, story) => {
  const t = " " + norm(text) + " ";
  return story.panels.map((p) => p.k.some((k) => t.includes(norm(k))));
};

// Nhận diện giọng nói tiếng Việt (nếu trình duyệt hỗ trợ)
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const listenVi = () => new Promise((resolve, reject) => {
  if (!SR) return reject("unsupported");
  try {
    const r = new SR();
    r.lang = "vi-VN"; r.interimResults = false; r.maxAlternatives = 1;
    r.onresult = (e) => resolve(e.results[0][0].transcript);
    r.onerror = (e) => reject(e.error || "error");
    r.onend = () => reject("no-speech");
    r.start();
  } catch (e) { reject("error"); }
});

EN.runStory = (root, o) => {
  const g = EN.gradeNo(), box = h("div");
  const stories = shuffle(STORIES[g] || []);
  root.append(h("a", { class: "back", href: o.listHref }, o.listText), h("h2", {}, `${o.topic.icon} ${o.topic.name}`), box);
  let i = 0;
  const det = (label, body) => h("details", { class: "hint-box" }, h("summary", {}, label), body);

  function show() {
    box.textContent = "";
    const s = stories[i % stories.length];
    let done = false, checked = false, hits = null;
    const area = h("textarea", { class: "input area", rows: "7", placeholder: "Em kể (viết) câu chuyện của em ở đây…", "aria-label": "Câu chuyện của em" });
    const result = h("div", { class: "fb story-check", "aria-live": "polite" });
    const mic = SR && h("button", { class: "btn mic", type: "button", onclick: async () => {
      mic.disabled = true; EN.toast("🎧 Đang nghe, em hãy kể thật rõ nhé");
      try { const t = await listenVi(); area.value = (area.value ? area.value.trim() + " " : "") + t; }
      catch (e) { EN.toast(e === "not-allowed" ? "Hãy cho phép dùng micro nhé" : "Chưa nghe rõ, em thử lại nhé"); }
      mic.disabled = false;
    } }, "🎤 Kể bằng giọng nói");

    const panels = h("div", { class: "story-panels" }, s.panels.map((p, k) =>
      h("section", { class: "card story-panel" },
        h("div", { class: "story-no" }, `Tranh ${k + 1}`),
        h("div", { class: "story-scene", "aria-hidden": "true" }, p.e),
        det("💡 Gợi ý cho tranh này", h("div", {}, h("p", {}, p.q),
          h("div", { class: "chips" }, p.w.map((w) => h("span", { class: "chip" }, w)))))) ));

    box.append(h("section", { class: "card" }, h("h3", {}, s.title), h("p", { class: "qtext" }, s.ask),
      h("div", { class: "row center" }, EN.speakBtn(s.ask, "🔊 Nghe đề", false, "vi"))),
      panels,
      det("🧭 Mẹo kể chuyện", h("ul", {}, (TIPS[g] || TIPS[3]).map((x) => h("li", {}, x)))),
      area,
      h("div", { class: "row center" }, mic,
        h("button", { class: "btn", type: "button", onclick: () => {
          if (!area.value.trim()) { EN.toast("Em hãy kể hoặc viết vài câu trước nhé"); area.focus(); return; }
          hits = cover(area.value, s); checked = true;
          const n = hits.filter(Boolean).length;
          result.className = "fb story-check " + (n === s.panels.length ? "good" : n >= Math.ceil(s.panels.length / 2) ? "good" : "bad");
          result.textContent = "";
          result.append(h("b", {}, n === s.panels.length ? "🌟 Tuyệt vời! Em đã kể đủ ý của tất cả các tranh." : `Em đã kể được ${n}/${s.panels.length} tranh.`),
            h("ul", {}, s.panels.map((p, k) => h("li", {}, hits[k] ? `✅ Tranh ${k + 1}: em đã nhắc đến ý chính.` : `💡 Tranh ${k + 1}: hãy thử nói thêm – ${p.q}`))));
        } }, "🔍 Kiểm tra các ý")),
      result,
      det("📄 Bài mẫu (xem sau khi kể xong nhé)", h("div", {}, h("p", { class: "sample" }, s.sample), EN.speakBtn(s.sample, "🔊 Nghe đọc", false, "vi"))),
      h("div", { class: "row center" },
        h("button", { class: "btn good", type: "button", onclick: () => {
          if (done) return;
          done = true;
          const pct = checked ? Math.max(60, Math.round((hits.filter(Boolean).length / s.panels.length) * 100)) : 60;
          EN.reward(true, o.progKey);
          EN.recordProg(o.progKey, pct);
          EN.toast("🌟 Giỏi lắm! Em đã kể xong câu chuyện.");
        } }, "✅ Em kể xong rồi"),
        h("button", { class: "btn ghost", type: "button", onclick: () => { i++; show(); } }, "Truyện khác ➜")));
  }
  show();
};

/* ----- Thêm chủ đề vào Tiếng Việt từng lớp ----- */
for (const g of [1, 2, 3, 4, 5]) {
  const gr = (window.VI || {}).grades && VI.grades[g];
  if (!gr || !STORIES[g]) continue;
  if (gr.topics.some((t) => t.id === "ke-chuyen-theo-tranh")) continue;
  const topic = { id: "ke-chuyen-theo-tranh", name: g <= 3 ? "Xem tranh kể chuyện" : "Kể chuyện theo tranh", icon: "🖼️", adv: false, kind: "story", stories: STORIES[g],
    desc: g === 1 ? "Xem 3 tranh, kể 3 câu" : g === 2 ? "Xem 4 tranh, kể 4–5 câu" : g === 3 ? "Kể có lời nói nhân vật" : "Kể lại truyện cổ tích, truyền thuyết và kể chuyện sáng tạo" };
  // đặt sau chủ đề "Tập viết/Tập làm văn" cơ bản, trước phần nâng cao
  const firstAdv = gr.topics.findIndex((t) => t.adv);
  gr.topics.splice(firstAdv < 0 ? gr.topics.length : firstAdv, 0, topic);
}
EN.viStories = STORIES;
})();
