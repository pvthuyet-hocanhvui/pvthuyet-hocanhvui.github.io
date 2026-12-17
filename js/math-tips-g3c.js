/* Gợi ý cách làm Toán lớp 3 (nâng cao, phần c): theo chủ đề và theo dạng câu hỏi */
window.MATH_TIPS = window.MATH_TIPS || {};
Object.assign(MATH_TIPS, {
  "3:gap-hon-kem": [
    ["Tổng của hai số", "Vẽ sơ đồ đoạn thẳng: số bé là 1 phần, số lớn là mấy phần như thế. Tìm tổng số phần bằng nhau, lấy tổng chia cho số phần để tìm giá trị của 1 phần, rồi tìm số em cần."],
    ["và hơn số (bé|lớn)", "Vẽ sơ đồ: số bé là 1 phần, số lớn là mấy phần như thế. Số lớn hơn số bé mấy phần? Phần chênh lệch đó ứng với số đơn vị đề cho, chia ra để tìm 1 phần."],
    ["gấp lên .* rồi giảm", "Làm lần lượt từ trái sang phải: gấp lên một số lần thì nhân, rồi giảm đi một số lần thì chia kết quả vừa tìm được."],
    ["câu nào sau đây đúng", "Muốn biết số này gấp mấy lần số kia thì lấy số lớn chia cho số bé (hoặc thử nhân số bé với 2, 3, 4, ... xem lần nào được số lớn). \"Hơn\" là hiệu hai số, không phải \"gấp\"."],
    ["giảm đi \\d+ lần", "Giảm đi một số lần thì lấy số đã cho chia cho số lần đó. Tìm xong số của bạn thứ hai rồi mới cộng (hoặc trừ) để tìm số cần hỏi."],
    ["có tất cả", "Tìm số của từng bạn: \"gấp\" thì nhân, \"nhiều hơn\" thì cộng, \"ít hơn\" thì trừ. Cuối cùng cộng số của cả ba bạn lại."],
    ["tuổi", "Tuổi mẹ gấp mấy lần tuổi con thì nhân tuổi con với số lần đó. Mẹ hơn con bao nhiêu tuổi thì lấy tuổi mẹ trừ tuổi con."],
    ["ít hơn", "Làm từng bước: \"gấp\" thì nhân trước. Sau đó \"ít hơn\" thì lấy số vừa tìm được trừ đi số đã cho. Chú ý xem \"ít hơn\" so với bạn nào."],
    ["nhiều hơn", "Làm từng bước: \"gấp\" thì nhân trước. Sau đó \"nhiều hơn\" thì lấy số vừa tìm được cộng thêm số đã cho. Chú ý xem \"nhiều hơn\" so với bạn nào."],
    ["", "Đọc xem đề so sánh \"gấp\" (nhân) hay \"nhiều hơn / ít hơn\" (cộng, trừ). Vẽ sơ đồ đoạn thẳng cho dễ nhìn, rồi làm từng bước."]
  ],
  "3:quy-luat-day-so": [
    ["Số hạng thứ", "Tìm xem mỗi số hơn số liền trước bao nhiêu đơn vị. Từ số đầu tiên đến số hạng thứ mấy có bao nhiêu lần \"thêm\"? Lấy số đầu cộng với (số lần thêm × số đơn vị mỗi lần)."],
    ["bảng nhân", "Các số của dãy là 3 × 1, 3 × 2, 3 × 3, ... Viết dãy theo bảng nhân, xem số cuối ứng với phép nhân nào thì dãy có bấy nhiêu số."],
    ["có bao nhiêu số hạng", "Số hạng cuối hơn số hạng đầu bao nhiêu? Chia hiệu đó cho số đơn vị mỗi lần thêm để được số lần thêm, rồi cộng thêm 1 (vì số đầu tiên cũng được đếm)."],
    ["số còn thiếu", "Lấy hai số cạnh nhau đã biết, tìm xem số sau hơn số trước bao nhiêu đơn vị. Rồi cộng (hoặc trừ) số đó để tìm số còn thiếu, và kiểm tra lại với các số bên cạnh."],
    ["số tiếp theo", "Xem hai số liền nhau: số sau hơn hay kém số trước mấy đơn vị (cộng, trừ), hay gấp số trước mấy lần (nhân)? Kiểm tra quy luật với các cặp số khác rồi tìm số tiếp theo."],
    ["", "Tìm quy luật: mỗi số hơn (hoặc gấp) số liền trước bao nhiêu, kiểm tra quy luật với mọi cặp số liền nhau rồi mới áp dụng."]
  ],
  "3:chu-vi-dien-tich-nang-cao": [
    ["Cạnh của một hình vuông tăng lên.*chu vi", "Chọn một cạnh dễ tính (ví dụ 2 cm), rồi tăng lên theo số lần đề cho. Tính chu vi hình vuông (cạnh × 4) trước và sau khi tăng, so sánh xem gấp mấy lần."],
    ["Cạnh của một hình vuông tăng lên.*diện tích", "Chọn một cạnh dễ tính (ví dụ 2 cm), rồi tăng lên theo số lần đề cho. Tính diện tích hình vuông (cạnh × cạnh) trước và sau khi tăng, so sánh xem gấp mấy lần."],
    ["Ghép.*chu vi", "Vẽ hình ghép các hình vuông thành một hàng. Chiều rộng bằng cạnh một hình vuông, chiều dài bằng tổng các cạnh nằm cạnh nhau. Rồi tính chu vi: (dài + rộng) × 2."],
    ["Ghép.*diện tích", "Diện tích hình chữ nhật ghép được bằng tổng diện tích các hình vuông nhỏ, hoặc tìm chiều dài, chiều rộng rồi lấy dài × rộng. Chọn cách em thấy dễ hơn."],
    ["tăng chiều dài lên gấp", "Tìm chiều dài mới trước (chiều dài nhân với số lần tăng). Chiều rộng giữ nguyên, rồi tính diện tích mới bằng chiều dài mới × chiều rộng."],
    ["chu vi bằng chu vi hình vuông", "Tính chu vi hình vuông (cạnh × 4) — đó cũng là chu vi hình chữ nhật. Nửa chu vi chính là (dài + rộng), nên lấy nửa chu vi trừ chiều dài sẽ ra chiều rộng."],
    ["chu vi .* chiều dài .*diện tích", "Nửa chu vi chính là tổng chiều dài và chiều rộng. Lấy nửa chu vi trừ chiều dài để tìm chiều rộng, rồi tính diện tích bằng dài × rộng."],
    ["diện tích .*chiều rộng .*chu vi", "Biết diện tích và chiều rộng, tìm chiều dài bằng phép chia (diện tích : chiều rộng). Rồi tính chu vi: (dài + rộng) × 2."],
    ["Hình vuông có chu vi", "Hình vuông có 4 cạnh bằng nhau, nên cạnh = chu vi : 4. Có cạnh rồi thì diện tích = cạnh × cạnh."],
    ["Hình vuông có diện tích", "Diện tích hình vuông = cạnh × cạnh. Tìm xem số nào nhân với chính nó được diện tích (nhẩm bảng nhân) để biết cạnh, rồi tính chu vi = cạnh × 4."],
    ["rào xung quanh", "Hàng rào dài bằng chu vi mảnh vườn nhưng không rào chỗ làm cổng. Tính chu vi trước, rồi trừ đi chiều rộng của cổng."],
    ["cắt thành các hình vuông", "Xem theo chiều dài cắt được mấy hình vuông (chiều dài : cạnh), theo chiều rộng cắt được mấy hình vuông (chiều rộng : cạnh), rồi nhân hai kết quả với nhau."],
    ["lát", "Xem theo chiều dài nền nhà xếp được mấy viên gạch và theo chiều rộng xếp được mấy viên, rồi nhân lại. Hoặc lấy diện tích nền nhà chia cho diện tích một viên gạch."],
    ["cắt đi một hình vuông.*chu vi", "Vẽ hình và đánh dấu các cạnh của phần bìa còn lại. Cắt ở góc thì các cạnh mới có thể \"thay\" cho các cạnh đã bị cắt: hãy so sánh với chu vi hình chữ nhật ban đầu."],
    ["cắt đi một hình vuông.*diện tích", "Diện tích phần còn lại = diện tích hình chữ nhật ban đầu − diện tích hình vuông bị cắt đi. Tính từng diện tích rồi trừ."],
    ["", "Vẽ hình ra nháp, ghi các số đo lên hình. Nhớ: chu vi hình chữ nhật = (dài + rộng) × 2, diện tích = dài × rộng; hình vuông: chu vi = cạnh × 4, diện tích = cạnh × cạnh."]
  ],
  "3:tinh-kheo-suy-luan": [
    ["Tính nhanh: .*\\+ …", "Ghép số đầu với số cuối, số thứ hai với số thứ hai từ cuối lên: các cặp như vậy có tổng bằng nhau. Đếm xem có bao nhiêu cặp rồi nhân với tổng mỗi cặp."],
    ["Tính nhanh: \\d+ × \\d+ [+−] \\d+ ×", "Hai tích có một thừa số giống nhau. Em nhóm thừa số giống nhau ra ngoài: a × b + a × c = a × (b + c), a × b − a × c = a × (b − c). Tính trong ngoặc trước."],
    ["Tính nhanh: \\d+ × \\d+ × \\d+", "Phép nhân có tính chất giao hoán và kết hợp. Em hãy đổi chỗ, nhóm hai thừa số nhân với nhau được số tròn chục, tròn trăm hoặc tròn nghìn trước, rồi nhân với thừa số còn lại."],
    ["Tính nhanh: \\d+ \\+", "Tìm hai số có tổng tròn chục hoặc tròn trăm (ví dụ chữ số hàng đơn vị cộng lại bằng 10), cộng chúng với nhau trước rồi mới cộng với các số còn lại."],
    ["bắt tay", "Vẽ các bạn bằng chấm rồi nối. Mỗi bạn bắt tay với tất cả các bạn còn lại; nhưng mỗi cái bắt tay giữa hai bạn bị đếm hai lần, nên phải chia đôi."],
    ["đoạn thẳng", "Mỗi điểm nối được với tất cả các điểm còn lại. Vì đoạn nối A với B cũng là đoạn nối B với A (bị đếm hai lần) nên em nhớ chia đôi kết quả."],
    ["cây đầu tiên ở đầu đường", "Số khoảng cách giữa các cây = độ dài đường : khoảng cách hai cây liền nhau. Trồng cây ở cả hai đầu thì số cây nhiều hơn số khoảng cách 1. Vẽ hình đoạn thẳng nhỏ để kiểm tra."],
    ["không trồng cây", "Số khoảng cách giữa các cây = độ dài đường : khoảng cách hai cây liền nhau. Hai đầu đường đều không trồng cây thì số cây ít hơn số khoảng cách 1. Vẽ hình đoạn thẳng nhỏ để kiểm tra."],
    ["Số bé nhất có bốn chữ số", "Số bé nhất thì chữ số hàng nghìn phải bé nhất có thể (khác 0), rồi dồn chữ số lớn vào các hàng bên phải (từ hàng đơn vị). Lần lượt thử cho đủ tổng các chữ số."],
    ["Số lớn nhất có bốn chữ số", "Số lớn nhất thì chữ số hàng nghìn phải lớn nhất có thể, rồi đến hàng trăm, hàng chục, hàng đơn vị. Chọn từng chữ số sao cho tổng các chữ số vừa đủ theo đề bài."],
    ["Viết liền", "Chia thành nhóm: các số có một chữ số và các số có hai chữ số. Đếm xem mỗi nhóm có bao nhiêu số, mỗi số có mấy chữ số, rồi cộng lại."],
    ["bao nhiêu số có hai chữ số", "Các số có hai chữ số bắt đầu từ số nhỏ nhất đến số lớn nhất. Số lượng số = (số cuối − số đầu) + 1."],
    ["chữ số hàng trăm", "Viết các số có ba chữ số bắt đầu bằng chữ số hàng trăm đã cho: số nhỏ nhất và số lớn nhất là số nào? Từ đó đếm xem có bao nhiêu số."],
    ["đứng thứ", "Vẽ các bạn thành một hàng. Số bạn đứng phía trước bạn đó là bao nhiêu? Lấy tổng số bạn trừ đi số bạn đứng trước và đứng chính bạn đó thì ra số bạn đứng phía sau; từ đó tìm thứ tự từ cuối hàng."],
    ["hình vuông được chia", "Đếm theo từng kích thước: hình vuông nhỏ 1 × 1, rồi hình vuông ghép 2 × 2, 3 × 3, ... Mỗi kích thước đếm có bao nhiêu hình, rồi cộng tất cả lại."],
    ["Sau bao nhiêu năm nữa", "Hiệu số tuổi của hai mẹ con không bao giờ thay đổi. Vẽ sơ đồ đoạn thẳng: khi tuổi mẹ gấp mấy lần tuổi con thì hiệu số tuổi ứng với mấy phần bằng nhau? Từ đó tìm tuổi con khi đó."],
    ["Tổng số tuổi của hai anh em", "Vẽ sơ đồ: nếu bớt phần anh hơn em đi thì hai anh em bằng tuổi nhau. Lấy tổng trừ đi phần hơn, rồi chia đôi để tìm tuổi em."],
    ["hai mẹ con có tổng", "Sau mỗi năm, mỗi người đều thêm 1 tuổi. Hai người, mỗi người thêm bằng nhau số năm, nên tính xem tổng tuổi tăng thêm bao nhiêu."],
    ["Mẹ hơn con", "Hiệu số tuổi giữa mẹ và con không thay đổi theo thời gian. Lấy tuổi con lúc đó cộng với số tuổi mẹ hơn con."],
    ["", "Đọc kĩ đề, xem là dạng nào (tính nhanh, đếm, tuổi, trồng cây...). Vẽ hình hoặc sơ đồ ra nháp để dễ nhìn, rồi làm từng bước."]
  ]
});
