/* Gợi ý cách làm Toán lớp 4 (chủ đề nâng cao): theo chủ đề và theo dạng câu hỏi */
window.MATH_TIPS = window.MATH_TIPS || {};
Object.assign(MATH_TIPS, {
  "4:tinh-nhanh": [
    ["Tính tổng: .*(số chẵn|số lẻ|hơn kém nhau)", "Đếm xem dãy có bao nhiêu số hạng. Ghép số đầu với số cuối, số thứ hai với số kề cuối, cứ thế tiếp: mỗi cặp có tổng bằng nhau. Số cặp bằng số số hạng chia 2."],
    ["Tính nhanh: [^\\n]*[×:][^\\n]*[×:][^\\n]*[×:]", "Nhìn xem có số nào nhân rồi lại chia cho đúng số đó không. Nhân rồi chia cho cùng một số thì giá trị không đổi, em bỏ chúng đi."],
    ["Tính nhanh: [^\\n]*\\d+ × \\d+ [+−] \\d+ × \\d+|Tính nhanh: [^\\n]*\\d+ × \\d+ [+−] \\d+\\s*$", "Tìm thừa số giống nhau ở các tích, rồi đưa ra ngoài: a × b + a × c = a × (b + c), a × b − a × c = a × (b − c). Số đứng một mình coi là số đó nhân với 1."],
    ["Tính nhanh: [^\\n]*\\d+ × \\d+ × \\d+", "Đổi chỗ, nhóm các thừa số để có tích tròn chục, tròn trăm (ví dụ 2 × 5, 4 × 25) rồi nhân. Phép nhân có tính chất giao hoán và kết hợp."],
    ["Tính nhanh: \\(", "Bỏ ngoặc cẩn thận: trước ngoặc có dấu trừ thì khi bỏ ngoặc phải đổi dấu các số trong ngoặc. Sau đó gạch bỏ các số giống nhau mà trái dấu."],
    ["Tính nhanh: [^\\n]*\\d+ \\+ \\d+ \\+ \\d+", "Đổi chỗ và ghép các số hạng sao cho tổng của chúng là số tròn chục, tròn trăm, tròn nghìn (phép cộng có tính chất giao hoán và kết hợp), rồi cộng các kết quả."],
    ["", "Đừng tính từng bước theo thứ tự. Hãy quan sát các số: ghép thành số tròn, hoặc đưa thừa số chung ra ngoài ngoặc, để phép tính trở nên dễ nhẩm."]
  ],
  "4:tim-x-nang-cao": [
    ["\\{\\d+/\\d+\\} [−:] x", "Ở đây x là số trừ hoặc số chia. Số trừ = số bị trừ − hiệu; số chia = số bị chia : thương. Làm phép tính với phân số rồi rút gọn kết quả."],
    ["\\{\\d+/\\d+\\}", "Xác định x là số hạng, số bị trừ, thừa số hay số bị chia, rồi dùng phép tính ngược lại. Với phân số: cộng trừ thì quy đồng mẫu số, nhân thì nhân tử với tử và mẫu với mẫu, chia thì nhân với phân số đảo ngược. Nhớ rút gọn kết quả."],
    ["\\(x [+−]", "Coi biểu thức trong ngoặc là một số chưa biết. Tìm giá trị của nó trước, sau đó mới tìm x."],
    ["x × \\d+ [+−] x|x [+−] x × \\d+|x × \\d+ [+−] x × \\d+", "Có x ở hai chỗ: đưa x ra ngoài, như x × 8 − x = x × (8 − 1), rồi tìm thừa số x. Nhớ x chính là x × 1."],
    ["\\d+ : x =", "Số chia chưa biết: số chia = số bị chia : thương."],
    ["\\d+ [+−] x [×:] \\d+|\\d+ [+−] x =", "Nhìn xem x đang ở vị trí nào (số trừ, số bị chia, …). Tìm trước phần có x bằng phép tính ngược lại, rồi mới tìm x. Số trừ = số bị trừ − hiệu."],
    ["x [×:] \\d+ [+−] \\d+|x [+−] \\d+ [×:]", "Làm từng bước từ ngoài vào trong: đưa số hạng đã biết sang vế phải bằng phép tính ngược để tìm phần chứa x, rồi tìm x."],
    ["", "Xác định x là thành phần nào của phép tính (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia), rồi dùng phép tính ngược lại. Vế phải là phép tính thì tính trước."]
  ],
  "4:quy-luat-day-so": [
    ["có bao nhiêu số hạng", "Tìm khoảng cách giữa hai số liền nhau. Số khoảng cách = (số cuối − số đầu) : khoảng cách giữa hai số liền nhau; số số hạng nhiều hơn số khoảng cách 1."],
    ["Số hạng thứ \\d+", "Tìm khoảng cách giữa hai số liền nhau. Số hạng thứ n bằng số đầu cộng với (n − 1) lần khoảng cách."],
    ["số hạng tiếp theo", "Xét các số liền nhau: tính hiệu của chúng. Nếu hiệu không đổi thì cộng thêm hiệu đó; nếu hiệu tăng dần đều thì tìm hiệu tiếp theo; nếu số sau gấp số trước một số lần thì nhân; nếu mỗi số bằng tổng hai số liền trước nó thì cộng hai số cuối."],
    ["", "Quan sát hai số liền nhau để tìm quy luật (cộng thêm, nhân lên, hiệu tăng dần, hoặc tổng hai số liền trước). Thử quy luật với vài số đầu rồi mới áp dụng."]
  ],
  "4:trung-binh-cong-nang-cao": [
    ["Số thứ hai (kém|hơn)", "Tìm tổng ba số = trung bình cộng × 3. Coi cả ba số bằng số thứ nhất: bớt phần \"hơn\" và thêm phần \"kém\" để tìm tổng ba số bằng nhau, rồi chia cho 3 để tìm số thứ nhất."],
    ["Nếu thêm số", "Tìm tổng cũ = trung bình cộng × số số hạng. Cộng thêm số mới để được tổng mới, rồi chia cho số số hạng mới (nhiều hơn 1)."],
    ["bỏ đi số", "Tìm tổng cũ = trung bình cộng × số số hạng. Trừ số bị bỏ đi để được tổng mới, rồi chia cho số số hạng còn lại (ít hơn 1)."],
    ["cô giáo|Để trung bình|thêm một số nữa", "Tính tổng sau khi thêm = trung bình cộng mới × số số hạng mới, và tổng trước khi thêm = trung bình cộng cũ × số số hạng cũ. Số thêm vào bằng hiệu hai tổng đó."],
    ["Cả hai nhóm|hai nhóm", "Tính tổng của từng nhóm = trung bình mỗi bạn × số bạn của nhóm. Cộng hai tổng, rồi chia cho tổng số bạn của cả hai nhóm."],
    ["", "Muốn tìm trung bình cộng hay số hạng, luôn tìm tổng trước: tổng = trung bình cộng × số số hạng. Rồi cộng hoặc trừ phần thay đổi, cuối cùng mới chia."]
  ],
  "4:chu-so-dem-suy-luan": [
    ["Có bao nhiêu số có [^\\n]*chia hết cho", "Tìm số bé nhất và số lớn nhất có số chữ số đó mà chia hết cho số đã cho. Các số này cách đều nhau đúng bằng số chia. Số các số = (số lớn nhất − số bé nhất) : số chia + 1."],
    ["Tìm chữ số x", "Dùng dấu hiệu chia hết cho 9: tổng các chữ số phải chia hết cho 9. Cộng các chữ số đã biết, rồi tìm chữ số x (từ 0 đến 9) để tổng chia hết cho 9."],
    ["cộng với số cũ", "Thêm chữ số 0 vào bên phải thì số mới gấp 10 lần số cũ. Số mới + số cũ bằng 10 lần số cũ + 1 lần số cũ, tức là bao nhiêu lần số cũ? Từ đó tìm số cũ."],
    ["viết thêm chữ số 0 vào bên phải", "Thêm chữ số 0 vào bên phải thì số mới gấp 10 lần số cũ. Số mới hơn số cũ bao nhiêu lần số cũ? Lấy hiệu chia cho số lần đó để tìm số cũ."],
    ["tổng hai chữ số là \\d+, chữ số hàng chục lớn hơn", "Đây là bài toán tổng – hiệu. Tổng và hiệu của chữ số hàng chục và chữ số hàng đơn vị đã biết: số lớn = (tổng + hiệu) : 2, số bé = (tổng − hiệu) : 2."],
    ["tổng hai chữ số của số đó bằng", "Cho chữ số hàng chục lần lượt là 1, 2, 3, … rồi tìm chữ số hàng đơn vị tương ứng. Chú ý chữ số hàng đơn vị chỉ có thể từ 0 đến 9. Đếm các trường hợp hợp lệ."],
    ["lập được bao nhiêu số", "Đếm theo từng hàng: chọn chữ số hàng cao nhất, rồi hàng tiếp theo trong các chữ số còn lại, … và nhân số cách chọn. Nếu có chữ số 0 thì hàng cao nhất không được là 0."],
    ["số chẵn lớn nhất", "Số chẵn có chữ số hàng đơn vị chẵn. Chọn chữ số hàng đơn vị là chữ số chẵn thích hợp, rồi xếp các chữ số còn lại theo thứ tự từ lớn đến bé. Thử các cách chọn rồi so sánh."],
    ["lớn nhất", "Xếp các chữ số theo thứ tự từ lớn đến bé, từ hàng cao nhất đến hàng thấp nhất."],
    ["bé nhất", "Xếp các chữ số từ bé đến lớn, nhưng chữ số hàng cao nhất không được là 0: chọn chữ số bé nhất khác 0 cho hàng cao nhất."],
    ["bắt tay|đoạn thẳng", "Mỗi người (mỗi điểm) kết hợp với tất cả những người (điểm) còn lại. Nhớ mỗi cặp bị đếm hai lần nên phải chia 2."],
    ["cách chọn", "Với mỗi cách chọn món thứ nhất, có thể chọn món thứ hai theo bao nhiêu cách? Nhân số cách chọn của từng món với nhau."],
    ["", "Đọc kĩ đề, xác định dạng: lập số, đếm, hay tìm số theo điều kiện. Có thể liệt kê hoặc vẽ sơ đồ để không bỏ sót trường hợp."]
  ]
});
