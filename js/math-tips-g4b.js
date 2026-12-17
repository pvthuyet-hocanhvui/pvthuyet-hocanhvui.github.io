/* Gợi ý cách làm Toán lớp 4 (đợt b): theo chủ đề và theo dạng câu hỏi */
window.MATH_TIPS = window.MATH_TIPS || {};
Object.assign(MATH_TIPS, {
  "4:don-vi-do": [
    ["Điền dấu", "Đổi cả hai vế về cùng một đơn vị (thường là đơn vị bé hơn) rồi so sánh hai số. Nhớ: 1 tạ = 100 kg, 1 yến = 10 kg, 1 tấn = 1000 kg."],
    ["\\{\\d+/\\d+\\}", "Đổi 1 đơn vị lớn ra đơn vị bé, rồi chia cho mẫu số của phân số (ví dụ một phần tư của 1 đơn vị là chia thành 4 phần bằng nhau)."],
    ["thế kỷ thứ|^Năm \\d+ thuộc", "Thế kỷ thứ n gồm 100 năm: bắt đầu từ năm (n − 1) × 100 + 1 và kết thúc ở năm n × 100. Muốn biết một năm thuộc thế kỷ nào, em xem năm đó nằm trong khoảng nào."],
    ["^\\s*\\d+ \\S+ \\d+ \\S+ =", "Đổi từng phần ra đơn vị bé nhất ở cuối câu, rồi cộng các kết quả lại."],
    ["thế kỷ", "1 thế kỷ = 100 năm. Đổi thế kỷ ra năm thì nhân với 100; đổi năm ra thế kỷ thì chia cho 100."],
    ["m²|dm²|cm²|mm²", "Nhớ mối quan hệ giữa các đơn vị diện tích: 1 m² = 100 dm², 1 dm² = 100 cm², 1 cm² = 100 mm². Đổi sang đơn vị bé hơn thì nhân, sang đơn vị lớn hơn thì chia; mỗi bậc nhân hay chia 100."],
    ["giờ|phút|giây|ngày", "Nhớ: 1 ngày = 24 giờ, 1 giờ = 60 phút, 1 phút = 60 giây. Đổi sang đơn vị bé hơn thì nhân, sang đơn vị lớn hơn thì chia."],
    ["", "Nhớ: 1 tấn = 10 tạ = 1000 kg; 1 tạ = 10 yến = 100 kg; 1 yến = 10 kg. Đổi sang đơn vị bé hơn thì nhân, sang đơn vị lớn hơn thì chia."]
  ],
  "4:goc-vuong-goc-song-song": [
    ["Trong cùng một mặt phẳng", "Vẽ hình ba đường thẳng. Nhớ tính chất: hai đường thẳng cùng vuông góc với một đường thẳng thứ ba thì có quan hệ gì với nhau? Hai đường thẳng cùng song song với đường thứ ba thì sao?"],
    ["KHÔNG vuông góc với cạnh", "Vẽ hình ra. Mỗi cạnh vuông góc với hai cạnh kề nó. Cạnh không vuông góc với cạnh đã cho là cạnh còn lại: nó có quan hệ gì với cạnh đó?"],
    ["cạnh nào song song với cạnh", "Trong hình chữ nhật và hình vuông, hai cạnh đối diện thì song song. Em xác định cạnh đối diện với cạnh đã cho (không chung đỉnh với nó)."],
    ["cặp cạnh song song|cặp cạnh bằng nhau", "Hình chữ nhật và hình vuông có các cạnh đối diện song song và bằng nhau. Em đếm xem có mấy cặp cạnh đối diện."],
    ["bao nhiêu góc vuông", "Nhớ đặc điểm của hình chữ nhật và hình vuông về các góc ở bốn đỉnh."],
    ["^Góc bẹt", "Góc bẹt bằng 180°. Hai góc kề nhau ghép lại thành góc bẹt thì tổng số đo của chúng bằng 180°, nên lấy 180° trừ đi số đo góc đã biết."],
    ["^Góc vuông", "Góc vuông bằng 90°. Tia nằm trong góc vuông chia nó thành hai góc nhỏ có tổng bằng 90°, nên lấy 90° trừ đi số đo góc đã biết."],
    ["chia góc", "Tia chia góc thành hai góc bằng nhau thì mỗi góc nhỏ bằng một nửa góc lớn: em lấy số đo góc lớn chia cho 2."],
    ["kim đồng hồ", "Hình dung vị trí hai kim lúc đó rồi so với góc vuông (90°) và góc bẹt (180°): nhỏ hơn, bằng hay lớn hơn?"],
    ["Góc đỉnh", "So sánh số đo góc với 90° và 180°: nhỏ hơn 90° là góc nhọn, bằng 90° là góc vuông, lớn hơn 90° và nhỏ hơn 180° là góc tù, bằng 180° là góc bẹt."],
    ["", "Góc vuông = 90°, góc bẹt = 180°, góc nhọn nhỏ hơn 90°, góc tù lớn hơn 90°. Hai đường thẳng vuông góc tạo thành 4 góc vuông; hai đường thẳng song song thì không bao giờ cắt nhau."]
  ],
  "4:hinh-binh-hanh-hinh-thoi": [
    ["Chiều cao tương ứng", "Diện tích hình bình hành bằng độ dài đáy nhân với chiều cao. Biết diện tích và đáy thì chiều cao bằng diện tích chia cho độ dài đáy."],
    ["đường chéo còn lại", "Diện tích hình thoi = (tích hai đường chéo) : 2. Nên tích hai đường chéo bằng diện tích nhân 2; rồi chia cho đường chéo đã biết để tìm đường chéo còn lại."],
    ["độ dài hai đường chéo", "Diện tích hình thoi bằng tích độ dài hai đường chéo rồi chia cho 2. Chú ý hai đường chéo phải cùng đơn vị đo."],
    ["^Hai đường chéo của hình thoi", "Em hình dung (hoặc vẽ) hình thoi với hai đường chéo: chúng cắt nhau tạo thành bốn góc như thế nào?"],
    ["^Diện tích hình thoi tính", "Nhớ công thức: diện tích hình thoi bằng tích hai đường chéo rồi lấy kết quả chia cho 2 (phép chia để lấy một nửa)."],
    ["^Hình nào", "Nhớ đặc điểm riêng của từng hình: hình bình hành có các cặp cạnh đối song song và bằng nhau; hình thoi có bốn cạnh bằng nhau và hai đường chéo vuông góc; hình chữ nhật có bốn góc vuông."],
    ["độ dài đáy", "Diện tích hình bình hành = độ dài đáy × chiều cao (đáy và chiều cao cùng đơn vị đo)."],
    ["^Một hình bình hành có chu vi", "Chu vi hình bình hành = (hai cạnh kề cộng lại) × 2. Lấy chu vi chia 2 được tổng hai cạnh kề, rồi trừ đi cạnh đã biết."],
    ["^Một hình thoi có chu vi", "Hình thoi có bốn cạnh bằng nhau, nên chu vi bằng cạnh × 4. Muốn tìm một cạnh thì lấy chu vi chia 4."],
    ["Tính chu vi hình thoi", "Hình thoi có bốn cạnh bằng nhau, nên chu vi bằng độ dài một cạnh nhân với 4."],
    ["Tính chu vi hình bình hành", "Hình bình hành có các cạnh đối bằng nhau. Chu vi = (độ dài hai cạnh kề cộng lại) × 2."],
    ["^Hình thoi .*Cạnh .* dài", "Hình thoi có bốn cạnh bằng nhau, nên cạnh cần tìm bằng cạnh đã cho."],
    ["^Hình bình hành .*Cạnh .* dài", "Trong hình bình hành, hai cạnh đối diện song song và bằng nhau. Xác định cạnh đối diện với cạnh cần tìm (cạnh không chung đỉnh với nó)."],
    ["", "Hình bình hành: các cạnh đối song song và bằng nhau, S = đáy × chiều cao. Hình thoi: bốn cạnh bằng nhau, hai đường chéo vuông góc, S = (tích hai đường chéo) : 2."]
  ],
  "4:trung-binh-cong": [
    ["Trung bình cộng của hai số là", "Số trung bình cộng bằng tổng các số chia cho số các số hạng. Ngược lại, tổng hai số bằng số trung bình cộng nhân với 2; biết tổng và một số thì trừ đi để tìm số còn lại."],
    ["trung bình mỗi (bạn|ngày)[^.?]*(làm|bán) được", "Đây là bài tìm tổng khi biết trung bình cộng: tổng = trung bình cộng × số các số hạng (số bạn, số ngày...)."],
    ["cân nặng lần lượt", "Cộng cân nặng của tất cả các bạn lại, rồi chia tổng cho số bạn."],
    ["Tìm số trung bình cộng|Số trung bình cộng của", "Muốn tìm số trung bình cộng của nhiều số, em tính tổng các số đó rồi chia cho số các số hạng (đếm xem có bao nhiêu số)."],
    ["", "Số trung bình cộng = tổng các số : số các số hạng. Tổng các số = số trung bình cộng × số các số hạng."]
  ],
  "4:tim-hai-so-tong-hieu": [
    ["nửa chu vi", "Nửa chu vi chính là tổng của chiều dài và chiều rộng. Đây là bài tìm hai số khi biết tổng và hiệu: số lớn = (tổng + hiệu) : 2, số bé = (tổng − hiệu) : 2."],
    ["Tìm số lớn", "Số lớn = (tổng + hiệu) : 2. Em cộng tổng với hiệu rồi chia cho 2."],
    ["Tìm số bé", "Số bé = (tổng − hiệu) : 2. Em lấy tổng trừ đi hiệu rồi chia cho 2."],
    ["Hỏi (con|kho thứ hai)", "Đây là số bé. Số bé = (tổng − hiệu) : 2. Em xác định đâu là tổng và đâu là hiệu của đề bài."],
    ["viên bi", "Bạn có nhiều hơn là số lớn. Số lớn = (tổng + hiệu) : 2. Em cộng tổng số bi với số bi hơn nhau rồi chia cho 2."],
    ["", "Xác định tổng và hiệu, rồi xem đề hỏi số lớn hay số bé. Số lớn = (tổng + hiệu) : 2; số bé = (tổng − hiệu) : 2. Có thể thử lại: hai số cộng lại bằng tổng, trừ nhau bằng hiệu."]
  ]
});
