/* Gợi ý cách làm Toán lớp 3 (bổ sung): thống kê và khả năng, toán lời văn, tìm x, rút về đơn vị */
window.MATH_TIPS = window.MATH_TIPS || {};
Object.assign(MATH_TIPS, {
  "3:thong-ke-kha-nang": [
    ["chọn mức độ", "Hỏi: sự việc này luôn xảy ra (chắc chắn), không bao giờ xảy ra (không thể), hay có lúc xảy ra có lúc không (có thể)?"],
    ["màu nào cao hơn", "So sánh số viên bi của hai màu: màu nào có nhiều viên bi hơn thì dễ lấy được hơn; hai màu bằng nhau thì khả năng như nhau."],
    ["Khả năng", "Nhìn xem trong hộp (hoặc trên xúc xắc) có những gì. Có thể lấy được thì chọn \"có thể\"; luôn lấy được thì \"chắc chắn\"; không có thì \"không thể\"."],
    ["mỗi hình ứng với[\\s\\S]*Tất cả", "Đếm số hình ở từng hàng, cộng lại, rồi lấy tổng số hình nhân với số được ghi ở \"mỗi hình ứng với\"."],
    ["mỗi hình ứng với[\\s\\S]*ứng với bao nhiêu", "Đếm số hình ở hàng được hỏi, rồi lấy số hình đó nhân với số được ghi ở \"mỗi hình ứng với\"."],
    ["mỗi hình ứng với", "Đếm số hình ở mỗi hàng rồi so sánh: hàng nào nhiều hình hơn thì số lượng nhiều hơn."],
    ["nhiều hơn[\\s\\S]*bao nhiêu", "Tìm số của hai mục trong bảng, rồi lấy số lớn trừ số bé."],
    ["(cộng lại|tất cả)", "Tìm số của từng mục trong bảng, rồi cộng các số đó lại với nhau."],
    ["(nhiều|ít)[^\\n]*nhất", "So sánh các số trong bảng. Chọn số lớn nhất (nhiều nhất) hoặc số bé nhất (ít nhất), rồi xem số đó ứng với mục nào."],
    ["", "Đọc kĩ tiêu đề của bảng, tìm đúng số liệu của từng mục rồi mới tính hoặc so sánh. Với khả năng: chắc chắn là luôn xảy ra, không thể là không bao giờ xảy ra."]
  ],
  "3:toan-loi-van": [
    ["Biểu thức nào", "Nghĩ xem phải làm phép tính nào trước (thường là nhân), phép tính nào sau. Rồi chọn biểu thức viết đúng thứ tự đó."],
    ["ít nhất bao nhiêu", "Chia số người cho số người mỗi xe chở được. Nếu còn dư thì những người còn lại vẫn cần thêm một xe nữa."],
    ["đưa cô bán hàng", "Tính số tiền phải trả trước (giá một cái nhân với số lượng). Rồi lấy số tiền đã đưa trừ đi số tiền phải trả."],
    ["và \\d+ (quyển|cái|chiếc|hộp)[^.]* giá", "Tính riêng tiền của từng món (giá một cái nhân với số lượng), rồi cộng hai số tiền lại."],
    ["cắt bỏ", "Trước hết lấy độ dài ban đầu trừ phần cắt bỏ để biết phần còn lại. Sau đó chia phần còn lại cho số đoạn."],
    ["xếp thành", "Chia để tìm số bạn ở mỗi hàng của lớp thứ nhất. Rồi tìm số bạn ở mỗi hàng của lớp thứ hai (hơn bao nhiêu thì cộng bấy nhiêu), cuối cùng nhân với số hàng."],
    ["gấp \\d+ lần của", "Tìm số của bạn thứ hai bằng phép nhân (gấp lên). Hỏi cả hai bạn thì cộng thêm số của bạn thứ nhất."],
    ["(ít hơn|nhiều hơn)[^.]*\\. Hỏi cả", "Tìm số của đại lượng thứ hai trước: ít hơn thì trừ, nhiều hơn thì cộng. Rồi cộng hai số lại để tìm cả hai."],
    ["chia đều[^.]*\\. Sau đó", "Chia đều để biết mỗi phần có bao nhiêu. Rồi cộng thêm số được thêm vào."],
    ["đã bán đi", "Tính số lượng lúc đầu bằng phép nhân (số nhóm nhân số vật ở mỗi nhóm). Rồi trừ đi số đã bán."],
    ["Mỗi ngày[\\s\\S]*Sau", "Tính số trang đã đọc sau nhiều ngày bằng phép nhân. Rồi lấy tổng số trang trừ đi số trang đã đọc."],
    ["nhập thêm", "Tính số chai ở các thùng bằng phép nhân (số thùng nhân số chai mỗi thùng). Rồi cộng thêm số chai nhập vào."],
    ["", "Đọc kĩ đề, xác định đề cho gì và hỏi gì. Tách thành hai bước: tìm số cần dùng trước, rồi mới tính điều đề hỏi. Viết lời giải ngắn gọn cho từng phép tính."]
  ],
  "3:tim-x": [
    ["nghĩ ra một số", "Làm ngược lại các bước theo thứ tự từ cuối về đầu: trừ đi thì ngược lại là cộng thêm, chia cho thì ngược lại là nhân với."],
    ["^Một số nhân", "Làm ngược từ cuối về đầu: cộng thêm thì ngược lại là trừ đi, nhân với thì ngược lại là chia cho. Em có thể gọi số đó là x để viết phép tính."],
    ["x × \\d+ \\+ x × \\d+", "Hai tích đều có thừa số x. Em gộp lại: x nhân với tổng hai thừa số còn lại, rồi tìm thừa số chưa biết bằng phép chia."],
    ["^Tìm x: \\(x [+−] \\d+\\) [×:]", "Coi biểu thức trong ngoặc là một số chưa biết. Tìm nó trước (tích chia thừa số kia, hoặc thương nhân số chia), rồi mới tìm x."],
    ["^Tìm x: \\d+ − \\(x", "Biểu thức trong ngoặc là số trừ: số trừ = số bị trừ − hiệu. Tìm nó trước, rồi mới tìm x."],
    ["^Tìm x: \\d+ : x", "x là số chia: số chia = số bị chia : thương."],
    ["^Tìm x: \\d+ − x", "x là số trừ: số trừ = số bị trừ − hiệu."],
    ["^Tìm x: x [+−] \\d+ [×:]", "Tính phép nhân (hoặc chia) ở vế trái trước. Rồi tìm x theo quy tắc: số bị trừ = hiệu + số trừ, số hạng = tổng − số hạng kia."],
    ["^Tìm x: (x [×:] \\d+|\\d+ × x) [+−] \\d+ =", "Vế trái có hai phép tính. Tìm \"phần có x\" trước: số hạng = tổng − số hạng kia, hoặc số bị trừ = hiệu + số trừ. Sau đó tìm x."],
    ["= \\d+ × \\d+", "Tính kết quả của phép nhân ở vế bên phải trước. Rồi tìm thừa số chưa biết bằng phép chia."],
    ["^Tìm x: x \\+", "x là số hạng chưa biết: số hạng = tổng − số hạng kia."],
    ["^Tìm x: x −", "x là số bị trừ: số bị trừ = hiệu + số trừ."],
    ["^Tìm x: x :", "x là số bị chia: số bị chia = thương × số chia."],
    ["×", "x là thừa số chưa biết: thừa số = tích : thừa số kia."],
    ["", "Xác định x là số hạng, số bị trừ, số trừ, thừa số, số bị chia hay số chia. Rồi dùng quy tắc tìm thành phần chưa biết tương ứng."]
  ],
  "3:rut-ve-don-vi": [
    ["trả lại", "Tìm giá tiền một cái (chia), tính tiền phải trả khi mua theo yêu cầu (nhân). Rồi lấy số tiền đã đưa trừ đi số tiền phải trả."],
    ["người thợ", "Nhiều người làm thì xong sớm hơn. Tìm một người làm xong trong bao nhiêu ngày (nhân số người với số ngày), rồi chia cho số người mới."],
    ["thì cần bao nhiêu", "Bước 1: tìm số vật ở mỗi nhóm (chia). Bước 2: lấy số vật đề hỏi chia cho số vật ở mỗi nhóm để biết cần bao nhiêu nhóm."],
    ["(mỗi giờ|đựng đều|hết [\\d ]+đồng|nặng|như nhau có tất cả)", "Bước 1: tìm giá trị của MỘT đơn vị (lấy tổng chia cho số đơn vị). Bước 2: nhân giá trị đó với số đơn vị đề hỏi."],
    ["", "Bước 1: tìm giá trị của MỘT đơn vị bằng phép chia. Bước 2: dùng giá trị đó để tìm kết quả (nhân, hoặc chia nếu hỏi số nhóm)."]
  ]
});
