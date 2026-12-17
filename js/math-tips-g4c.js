/* Gợi ý cách làm Toán lớp 4 (phần c): phân số, tỉ số, thống kê, tổng – hiệu – tỉ */
window.MATH_TIPS = window.MATH_TIPS || {};
Object.assign(MATH_TIPS, {
  "4:phan-so": [
    ["^Rút gọn", "Tìm một số lớn hơn 1 mà cả tử số và mẫu số cùng chia hết, rồi chia cả hai cho số đó; làm đến khi không rút gọn được nữa thì được phân số tối giản."],
    ["Phân số nào .*tối giản", "Phân số tối giản là phân số mà tử số và mẫu số không cùng chia hết cho số nào lớn hơn 1. Thử rút gọn từng phân số, phân số nào không rút gọn được thì chọn."],
    ["Mẫu số chung", "Tìm số bé nhất mà cả hai mẫu số cùng chia hết: lần lượt đếm các bội của mẫu số lớn hơn cho đến khi gặp số chia hết cho mẫu số còn lại."],
    ["^Quy đồng", "Tìm mẫu số chung, rồi nhân cả tử số và mẫu số của mỗi phân số với cùng một số để mẫu số mới bằng mẫu số chung."],
    ["Tìm số thích hợp", "Hai phân số bằng nhau: so sánh hai mẫu số (hoặc hai tử số) đã biết để tìm số lần nhân hoặc chia, rồi làm đúng như vậy với số còn lại."],
    ["Điền dấu", "Nếu cùng mẫu số thì so sánh các tử số; nếu khác mẫu số thì quy đồng mẫu số trước, rồi so sánh các tử số."],
    ["lớn nhất|bé nhất|nhỏ nhất", "Quy đồng mẫu số các phân số rồi so sánh các tử số: tử số lớn nhất thì phân số lớn nhất, tử số bé nhất thì phân số bé nhất."],
    ["Phân số chỉ|chia thành .*phần bằng nhau|phần được tô", "Mẫu số là tổng số phần bằng nhau (cả hộp hoặc cả hình), tử số là số phần đang xét (phần đã tô, phần được hỏi)."],
    ["", "Rút gọn: chia cả tử số và mẫu số cho cùng một số. Quy đồng: đưa các phân số về cùng mẫu số. So sánh: cùng mẫu số thì phân số nào có tử số lớn hơn là lớn hơn."]
  ],
  "4:phep-tinh-phan-so": [
    ["Tính:.*\\} \\+ ", "Phép cộng: nếu hai phân số khác mẫu số thì quy đồng mẫu số trước; cộng hai tử số, giữ nguyên mẫu số, rồi rút gọn kết quả."],
    ["Tính:.*\\} − ", "Phép trừ: nếu hai phân số khác mẫu số thì quy đồng mẫu số trước; trừ hai tử số, giữ nguyên mẫu số, rồi rút gọn kết quả."],
    ["Tính:.*\\} × \\{", "Nhân hai phân số: lấy tử số nhân với tử số, mẫu số nhân với mẫu số. Nên rút gọn trước khi nhân hoặc rút gọn kết quả."],
    ["Tính:.*\\} × \\d", "Nhân phân số với số tự nhiên: lấy tử số nhân với số tự nhiên, giữ nguyên mẫu số, rồi rút gọn kết quả."],
    ["Tính:.*\\} : \\{", "Chia hai phân số: lấy phân số thứ nhất nhân với phân số thứ hai đã đảo ngược (đổi chỗ tử số và mẫu số), rồi rút gọn kết quả."],
    ["Tính:.*\\} : \\d", "Chia phân số cho số tự nhiên (khác 0): giữ nguyên tử số, lấy mẫu số nhân với số tự nhiên, rồi rút gọn kết quả."],
    ["^\\{\\d+/\\d+\\} của một số", "Biết một phân số của số cần tìm: lấy giá trị đã cho chia cho phân số đó (nhân với phân số đảo ngược), hoặc chia cho tử số rồi nhân với mẫu số."],
    ["^\\{\\d+/\\d+\\} của ", "Muốn tìm phân số của một số: lấy số đó chia cho mẫu số rồi nhân với tử số."],
    ["đã dùng|đã bán|đã lấy|còn lại|còn bao nhiêu", "Bài toán “bớt đi”: dùng phép trừ hai phân số, quy đồng mẫu số nếu cần, rồi rút gọn kết quả."],
    ["đổ thêm|thêm|tất cả", "Bài toán “gộp lại”: dùng phép cộng hai phân số, quy đồng mẫu số nếu cần, rồi rút gọn kết quả."],
    ["\\{\\d+/\\d+\\} (số|sợi|quãng|tổng)|cắt lấy", "Tìm phân số của một số: lấy cả số chia cho mẫu số rồi nhân với tử số. Chú ý xem đề hỏi phần đó hay phần còn lại."],
    ["", "Cộng, trừ: quy đồng mẫu số rồi tính trên tử số. Nhân: tử nhân tử, mẫu nhân mẫu. Chia: nhân với phân số đảo ngược. Cuối cùng rút gọn."]
  ],
  "4:ti-so-ban-do": [
    ["Tìm tỉ số", "Tỉ số của a và b là a : b, viết thành phân số {a/b}. Nhớ đổi về cùng đơn vị (nếu có) rồi rút gọn thành phân số tối giản."],
    ["^Tổng của hai số", "Bài toán tổng – tỉ: vẽ sơ đồ theo số phần bằng nhau; tổng số phần = tử số + mẫu số của tỉ; giá trị một phần = tổng chia cho tổng số phần; rồi nhân với số phần của mỗi số."],
    ["^Hiệu của hai số", "Bài toán hiệu – tỉ: vẽ sơ đồ; hiệu số phần = mẫu số − tử số; giá trị một phần = hiệu chia cho hiệu số phần; rồi nhân với số phần của mỗi số."],
    ["Bản đồ có tỉ lệ", "Tỉ lệ 1 : n nghĩa là 1 cm trên bản đồ ứng với n cm trên thực tế. Hãy đổi n cm sang đơn vị đề hỏi (100 cm = 1 m, 100 000 cm = 1 km)."],
    ["^Trên bản đồ .*thực tế", "Độ dài thực tế = độ dài trên bản đồ × mẫu số của tỉ lệ. Rồi đổi kết quả (đang là cm) sang đơn vị đề hỏi: 100 cm = 1 m, 100 000 cm = 1 km."],
    ["^Quãng đường thực tế", "Đổi độ dài thực tế ra xăng-ti-mét trước (1 m = 100 cm, 1 km = 100 000 cm), rồi chia cho mẫu số của tỉ lệ để được độ dài trên bản đồ."],
    ["", "Tỉ số a : b viết là {a/b}. Bài toán tổng – tỉ, hiệu – tỉ: vẽ sơ đồ, tìm giá trị một phần. Tỉ lệ 1 : n: độ dài thực tế gấp n lần độ dài trên bản đồ."]
  ],
  "4:thong-ke-kha-nang": [
    ["Cột cao nhất hơn cột thấp nhất", "Tìm cột cao nhất và cột thấp nhất, lấy số ô của cột cao nhất trừ số ô của cột thấp nhất rồi nhân với giá trị mỗi ô."],
    ["Tất cả có bao nhiêu", "Mỗi cột cao bao nhiêu ô thì tính bấy nhiêu lần giá trị một ô. Cộng số ô của tất cả các cột rồi nhân với giá trị một ô (hoặc tính từng cột rồi cộng lại)."],
    ["Biểu đồ cột[\\s\\S]*có bao nhiêu", "Tìm cột của tổ (lớp, ngày) được hỏi, đếm số ô của cột rồi nhân với giá trị mỗi ô."],
    ["Tung một đồng xu \\d+ lần, có", "Mỗi lần tung chỉ xuất hiện mặt sấp hoặc mặt ngửa: lấy tổng số lần tung trừ đi số lần đã xuất hiện mặt còn lại."],
    ["Mặt .*xuất hiện bao nhiêu lần", "Xem dãy kết quả đã ghi, lần lượt đánh dấu từng kết quả đúng với mặt được hỏi rồi đếm số lần đã đánh dấu."],
    ["lớn nhất hơn số bé nhất", "Tìm số lớn nhất và số bé nhất trong bảng số liệu rồi lấy số lớn nhất trừ đi số bé nhất."],
    ["nhiều nhất|ít nhất", "So sánh các số trong bảng số liệu: số lớn nhất ứng với nơi nhiều nhất, số bé nhất ứng với nơi ít nhất. Đọc đúng tên tương ứng."],
    ["kết quả về màu", "Mỗi màu bi trong hộp là một kết quả có thể xảy ra khi lấy một viên. Hãy đếm số màu được nêu trong đề (không cần quan tâm số viên)."],
    ["Khả năng .*cao hơn", "Màu nào có nhiều viên hơn thì dễ lấy được hơn, khả năng lấy được màu đó cao hơn."],
    ["Lấy được viên bi", "Xem trong hộp có những màu nào: chỉ có một màu thì chắc chắn lấy được màu đó; không có màu đó thì không thể; có cả hai màu thì có thể nhưng không chắc chắn."],
    ["Gieo một con xúc xắc", "Liệt kê các số chấm có thể xuất hiện rồi chọn những số thỏa điều kiện của đề (số lẻ, lớn hơn một số cho trước, ...)."],
    ["vòng quay", "Mỗi phần của vòng quay là một kết quả có thể xảy ra; đếm số phần để biết có bao nhiêu kết quả khác nhau."],
    ["", "Đọc kỹ bảng số liệu hoặc biểu đồ, đếm hoặc so sánh các số. Với khả năng xảy ra: chắc chắn, có thể, không thể; nhiều hơn thì khả năng cao hơn."]
  ],
  "4:tong-hieu-ti-nang-cao": [
    ["Ba số có tổng", "Bớt các phần hơn kém để ba số bằng số bé nhất: tổng trừ đi các phần hơn kém được 3 lần số thứ ba; chia 3 rồi tìm lần lượt các số còn lại."],
    ["Nếu .* cho .* thì hai bạn có số nhãn vở bằng nhau", "Số nhãn vở hai bạn hơn kém nhau gấp đôi số nhãn đã cho. Vẽ sơ đồ theo tỉ số, tìm giá trị một phần từ hiệu, rồi tìm số của mỗi bạn (hoặc tổng) theo câu hỏi."],
    ["chuyển .* thì hai thùng|Phải chuyển", "Hai bên bằng nhau thì mỗi bên bằng tổng chia 2. Số phải chuyển bằng một nửa hiệu của hai số ban đầu."],
    ["Hiện nay tuổi mẹ gấp", "Hiệu số tuổi không đổi theo năm tháng: vẽ sơ đồ hiệu – tỉ để tìm tuổi hiện nay, rồi cộng hoặc trừ số năm; nhớ mỗi người thêm hoặc bớt cùng số tuổi."],
    ["hình chữ nhật có chiều rộng bằng", "Vẽ sơ đồ hiệu – tỉ để tìm chiều dài, chiều rộng, rồi tính chu vi: (dài + rộng) × 2, hoặc diện tích: dài × rộng."],
    ["^Hai lớp", "Vẽ sơ đồ tổng – tỉ: tìm giá trị một phần, rồi tính số cây mỗi lớp. Đề hỏi hơn kém bao nhiêu thì lấy số phần hơn kém nhân với một phần."],
    ["thùng thứ hai bằng", "Tìm số gạo ban đầu của thùng thứ hai (lấy phân số của số), rồi cộng thêm số kg đổ vào; chú ý đề hỏi thùng nào."],
    ["^Hiệu của hai số|^Tổng của hai số", "Vẽ sơ đồ theo tỉ số. Biết tổng thì chia tổng cho tổng số phần, biết hiệu thì chia hiệu cho hiệu số phần để được một phần, rồi tìm đại lượng đề hỏi."],
    ["", "Vẽ sơ đồ đoạn thẳng, xác định đại lượng nào không đổi (tổng hoặc hiệu), tìm giá trị một phần rồi tính từng bước theo câu hỏi."]
  ]
});
