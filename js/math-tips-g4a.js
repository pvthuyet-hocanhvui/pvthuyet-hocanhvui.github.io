/* Gợi ý cách làm Toán lớp 4 (đợt a): theo chủ đề và theo dạng câu hỏi */
window.MATH_TIPS = window.MATH_TIPS || {};
Object.assign(MATH_TIPS, {
  "4:so-den-lop-trieu": [
    ["đọc là", "Tách số thành từng lớp (lớp đơn vị, lớp nghìn, lớp triệu), mỗi lớp 3 chữ số, tính từ phải sang trái. Đọc từng lớp từ trái sang phải rồi thêm tên lớp; chú ý chữ số 0 ở hàng chục thì đọc \"linh\"."],
    ["Viết số: ", "Viết từng lớp theo thứ tự triệu, nghìn, đơn vị. Lớp nào không được đọc đến hoặc hàng nào bị bỏ qua thì điền chữ số 0, để mỗi lớp đủ 3 chữ số."],
    ["Số gồm", "Viết chữ số vào đúng hàng: triệu, trăm nghìn, chục nghìn, nghìn, trăm, chục, đơn vị. Hàng nào đề không nhắc tới thì viết chữ số 0."],
    ["thuộc hàng nào", "Đếm hàng từ phải sang trái: đơn vị, chục, trăm, nghìn, chục nghìn, trăm nghìn, triệu. Xem chữ số đó đứng ở vị trí thứ mấy."],
    ["có giá trị", "Xác định chữ số đó ở hàng nào, rồi lấy chữ số nhân với giá trị của hàng (hàng chục là 10, hàng trăm là 100, hàng nghìn là 1000...)."],
    ["Làm tròn", "Nhìn chữ số ở ngay bên phải hàng cần làm tròn: từ 5 trở lên thì làm tròn lên, bé hơn 5 thì giữ nguyên. Sau đó các chữ số bên phải hàng ấy đều thành 0."],
    ["Điền dấu", "So sánh số chữ số trước: số nào có nhiều chữ số hơn thì lớn hơn. Nếu bằng nhau, so sánh từng cặp chữ số từ hàng cao nhất; gặp cặp khác nhau đầu tiên thì dừng lại."],
    ["lớn nhất|bé nhất|nhỏ nhất", "So sánh số chữ số của các lựa chọn, rồi so sánh từng cặp chữ số từ hàng cao nhất xuống. Chú ý đề hỏi số lớn nhất hay bé nhất."],
    ["", "Chia số thành các lớp (đơn vị, nghìn, triệu), mỗi lớp 3 chữ số từ phải sang trái, rồi làm việc với từng lớp và từng hàng."]
  ],
  "4:day-so-chan-le": [
    ["liền sau", "Số liền sau hơn số đã cho 1 đơn vị, nên em cộng thêm 1."],
    ["liền trước", "Số liền trước kém số đã cho 1 đơn vị, nên em trừ đi 1."],
    ["Tìm số tiếp theo", "Tính hiệu của hai số đứng cạnh nhau để tìm quy luật (mỗi số hơn hay kém số trước bao nhiêu). Kiểm tra quy luật với vài cặp số rồi áp dụng cho số tiếp theo."],
    ["Tổng của (hai|ba) số", "Các số liên tiếp hơn kém nhau đều (số tự nhiên liên tiếp hơn kém nhau 1 đơn vị, số chẵn hoặc số lẻ liên tiếp hơn kém nhau 2 đơn vị). Em tìm số ở giữa hoặc số bé nhất từ tổng đã cho, rồi suy ra số cần tìm."],
    ["bao nhiêu số (chẵn|lẻ)", "Các số chẵn (hoặc số lẻ) liên tiếp cách nhau 2 đơn vị. Số lượng các số = (số cuối − số đầu) : 2 + 1."],
    ["bao nhiêu số tự nhiên", "Các số tự nhiên liên tiếp cách nhau 1 đơn vị. Số lượng các số = (số cuối − số đầu) + 1."],
    ["Số (chẵn|lẻ)( lớn nhất| nhỏ nhất| bé nhất)? (nhỏ hơn|lớn hơn)", "Tìm số liền trước (hoặc liền sau) rồi kiểm tra tận cùng. Nếu chưa đúng loại số chẵn hoặc số lẻ, em thêm hoặc bớt 1 nữa."],
    ["khác nhau", "Số lớn nhất: chọn chữ số lớn nhất ở hàng cao nhất rồi lần lượt các chữ số nhỏ hơn, không lặp. Số bé nhất: chữ số đầu tiên phải khác 0, các hàng sau chọn chữ số nhỏ nhất chưa dùng."],
    ["Số (chẵn|lẻ)( lớn nhất| bé nhất| nhỏ nhất)? có", "Nhớ số có số chữ số cho trước bé nhất và lớn nhất. Sau đó xét chữ số tận cùng: số chẵn tận cùng là 0, 2, 4, 6, 8; số lẻ tận cùng là 1, 3, 5, 7, 9."],
    ["Số tự nhiên (lớn nhất|bé nhất|nhỏ nhất) có", "Số lớn nhất có số chữ số cho trước gồm toàn chữ số 9. Số bé nhất bắt đầu bằng 1 rồi các chữ số sau toàn 0."],
    ["Số nào dưới đây là số chẵn", "Chỉ nhìn chữ số tận cùng của mỗi số: số chẵn tận cùng là 0, 2, 4, 6, 8."],
    ["Số nào dưới đây là số lẻ", "Chỉ nhìn chữ số tận cùng của mỗi số: số lẻ tận cùng là 1, 3, 5, 7, 9."],
    ["", "Số chẵn tận cùng là 0, 2, 4, 6, 8; số lẻ tận cùng là 1, 3, 5, 7, 9. Hai số tự nhiên liên tiếp hơn kém nhau 1; hai số chẵn hoặc hai số lẻ liên tiếp hơn kém nhau 2."]
      ],
      "4:cong-tru-nhieu-chu-so": [
        ["Tìm số hạng chưa biết|Số nào cộng với", "Số hạng chưa biết = tổng − số hạng đã biết. Em lấy tổng trừ đi số hạng đã cho, rồi cộng lại để thử."],
        ["Số nào bị .* trừ đi", "Đây là tìm số trừ: số trừ = số bị trừ − hiệu. Em lấy số bị trừ (số đứng trước \"bị\") trừ đi hiệu."],
        ["Số nào trừ đi", "Đây là tìm số bị trừ: số bị trừ = hiệu + số trừ. Em lấy hiệu cộng với số trừ."],
        ["nhiều hơn.*(ít hơn|ít)|ít hơn.*nhiều hơn", "Bài có nhiều bước: tính lần lượt từng tuần (hoặc từng đại lượng) theo đúng thứ tự đề cho. \"Nhiều hơn\" thì cộng, \"ít hơn\" thì trừ, rồi mới trả lời câu hỏi cuối cùng."],
        ["đã cho mượn|nhập thêm", "Bài có nhiều bước: lấy số ban đầu, trừ đi số đã cho mượn (trừ), rồi cộng thêm số mới nhập (cộng), làm theo đúng thứ tự trong đề."],
        ["Cả hai|Tổng|tất cả", "Tìm số của đại lượng còn lại trước (\"nhiều hơn\" thì cộng, \"ít hơn\" thì trừ), rồi cộng hai số lại để được số cần tìm."],
        ["Kết quả của phép tính", "Đặt tính sao cho các chữ số cùng hàng thẳng cột, rồi tính từ phải sang trái. Phép cộng nhớ khi tổng của hàng từ 10 trở lên; phép trừ mượn khi chữ số trên bé hơn chữ số dưới."],
        ["Tính: .* [+−] .* [+−] ", "Biểu thức chỉ có phép cộng, phép trừ nên tính lần lượt từ trái sang phải. Mỗi bước em đặt tính thẳng hàng rồi tính từ phải sang trái."],
        ["Tính: ", "Đặt tính sao cho các chữ số cùng hàng thẳng cột, rồi tính từ phải sang trái. Phép cộng nhớ khi tổng của hàng từ 10 trở lên; phép trừ mượn khi chữ số trên bé hơn chữ số dưới."],
        ["", "Xác định đề hỏi tìm tổng, hiệu hay thành phần chưa biết, rồi chọn phép cộng hoặc phép trừ phù hợp. Đặt tính thẳng hàng và tính từ phải sang trái."]
      ],
      "4:nhan-chia-nhieu-chu-so": [
        ["Tính nhẩm: .* × (10|100|1000)\\b", "Nhân với 10, 100, 1000... thì viết thêm 1, 2, 3... chữ số 0 vào bên phải số đó."],
        ["Tính nhẩm: .* : (10|100|1000)\\b", "Chia cho 10, 100, 1000... thì bỏ đi 1, 2, 3... chữ số 0 ở bên phải số đó."],
        ["Tính nhẩm: ", "Em tách số thành các phần tròn chục, tròn trăm hoặc tròn nghìn để nhẩm. Với phép nhân, nhân các chữ số khác 0 rồi viết thêm các chữ số 0; với phép chia, bỏ bớt các chữ số 0 giống nhau ở cuối số bị chia và số chia."],
        ["Số dư", "Đặt tính rồi chia lần lượt từ trái sang phải đến hết. Số còn lại cuối cùng là số dư, và số dư luôn bé hơn số chia."],
        ["Thương của phép chia", "Đặt tính rồi chia lần lượt từ trái sang phải: ước lượng chữ số của thương, nhân với số chia, trừ đi rồi hạ chữ số tiếp theo. Nếu còn dư thì thương không tính phần dư."],
        ["xếp thành các hàng", "Muốn biết xếp được bao nhiêu hàng đầy đủ thì lấy tổng số học sinh chia cho số bạn mỗi hàng. Phần dư không đủ một hàng nên không tính vào số hàng."],
        ["chia đều", "Chia đều thì dùng phép chia: lấy tổng số chia cho số phần. Đặt tính rồi chia từ trái sang phải, nhân lại để kiểm tra."],
        ["chuyến|mỗi hộp|Mỗi .* có", "Mỗi lần (mỗi chuyến, mỗi hộp...) có một số bằng nhau, nhiều lần như vậy thì dùng phép nhân. Em đặt tính rồi nhân với từng chữ số của thừa số thứ hai, viết các tích riêng lệch hàng rồi cộng lại."],
        ["Tính: .* : ", "Đặt tính rồi chia từ trái sang phải: ước lượng chữ số của thương, nhân với số chia, trừ đi rồi hạ chữ số tiếp theo. Có thể thử lại bằng phép nhân."],
        ["(Tính: |Kết quả của phép tính ).* × ", "Đặt tính rồi nhân với từng chữ số của thừa số thứ hai (từ hàng đơn vị), viết các tích riêng lệch hàng với nhau rồi cộng lại. Chú ý khi thừa số có chữ số 0."],
        ["", "Xác định bài toán là phép nhân hay phép chia: nhiều nhóm bằng nhau thì nhân, chia đều hoặc hỏi bao nhiêu nhóm thì chia. Đặt tính rồi làm từng bước."]
      ],
      "4:tinh-chat-bieu-thuc": [
        ["Điền số thích hợp[^\\n]*:[\\s⏎]*\\d+ \\+ \\d+ = \\d+ \\+ \\?", "Dùng tính chất giao hoán của phép cộng: đổi chỗ các số hạng thì tổng không đổi. Số cần điền là số hạng còn lại ở vế bên kia."],
        ["Điền số thích hợp[^\\n]*:[\\s⏎]*\\(\\d+ \\+ \\d+\\) \\+ \\d+ = ", "Dùng tính chất kết hợp của phép cộng: (a + b) + c = a + (b + c). Em xem số nào đứng ở vị trí dấu ? ở vế bên kia."],
        ["Điền số thích hợp[^\\n]*:[\\s⏎]*\\(\\d+ × \\d+\\) × \\d+ = ", "Dùng tính chất kết hợp của phép nhân: (a × b) × c = a × (b × c). Em xem số nào đứng ở vị trí dấu ? ở vế bên kia."],
        ["Điền số thích hợp[^\\n]*:[\\s⏎]*\\d+ × \\(\\d+ \\+ \\d+\\) = ", "Dùng tính chất nhân một số với một tổng: a × (b + c) = a × b + a × c. Em so sánh hai vế để tìm số còn thiếu."],
        ["Điền số thích hợp[^\\n]*:[\\s⏎]*\\d+ × \\d+ [+−] \\d+ × \\d+ = ", "Hai tích có chung một thừa số thì đưa thừa số chung ra ngoài: a × b + a × c = a × (b + c). Với phép trừ cũng làm tương tự: a × b − a × c = a × (b − c)."],
        ["Điền số thích hợp[^\\n]*:[\\s⏎]*\\d+ × \\d+ = \\d+ × \\?", "Dùng tính chất giao hoán của phép nhân: đổi chỗ hai thừa số thì tích không đổi. Số cần điền là thừa số còn lại."],
        ["Điền số thích hợp", "Nhìn xem hai vế khác nhau ở chỗ nào để nhận ra tính chất cần dùng: giao hoán, kết hợp hay nhân một số với một tổng (hiệu). Sau đó xác định số thay cho dấu ?."],
        ["Điền dấu", "Tính giá trị của từng vế (làm trong ngoặc trước, nhân chia trước, cộng trừ sau) rồi so sánh hai kết quả. Cũng có thể dùng tính chất phép tính để nhận ra hai vế bằng nhau."],
        ["Tính giá trị của biểu thức .* với", "Thay chữ bằng số đã cho (nhớ giữ nguyên dấu phép tính), rồi tính giá trị biểu thức theo thứ tự: trong ngoặc trước, nhân chia trước, cộng trừ sau."],
        ["Tính giá trị của biểu thức:? ?\\(", "Làm phần trong ngoặc trước, sau đó thực hiện các phép tính còn lại từ trái sang phải."],
        ["Tính giá trị của biểu thức", "Nhớ thứ tự thực hiện: nhân và chia làm trước, cộng và trừ làm sau; có ngoặc thì tính trong ngoặc trước. Cùng cấp thì làm từ trái sang phải."],
        ["mua|trả|đưa", "Tính số tiền từng loại hàng (số lượng × giá một món), cộng lại để được tổng tiền. Nếu đề hỏi tiền trả lại thì lấy số tiền đưa trừ đi tổng tiền mua."],
        ["", "Nhớ thứ tự thực hiện phép tính trong biểu thức và các tính chất: giao hoán, kết hợp, nhân một số với một tổng. Biết dạng bài thì mới chọn đúng cách."]
  ]
});
