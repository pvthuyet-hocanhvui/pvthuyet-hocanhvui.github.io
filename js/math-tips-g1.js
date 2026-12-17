/* Gợi ý cách làm Toán lớp 1: theo chủ đề và theo dạng câu hỏi */
window.MATH_TIPS = window.MATH_TIPS || {};
Object.assign(MATH_TIPS, {
  "1:so-0-10": [
    ["Nhóm nào", "Đếm số vật ở nhóm A, rồi đếm số vật ở nhóm B. Nhóm có số lớn hơn thì có nhiều vật hơn."],
    ["không có .* nào", "Không có vật nào thì ta viết số 0."],
    ["bao nhiêu", "Đếm từng vật, chạm vào mỗi vật một lần và không đếm sót, không đếm lặp. Số đếm cuối cùng là kết quả."],
    ["liền sau", "Số liền sau là số đứng ngay sau khi đếm: đếm thêm 1."],
    ["liền trước", "Số liền trước là số đứng ngay trước khi đếm: đếm lùi 1."],
    ["ở giữa", "Đếm từ số bé đến số lớn, số nằm giữa hai số đó là số cần tìm."],
    ["Điền dấu", "Đếm từ 0 đến 10: số nào đứng sau thì lớn hơn. Lớn hơn dùng dấu >, bé hơn dùng dấu <, bằng nhau dùng dấu =."],
    ["lớn nhất|bé nhất", "Đếm từ 0 đến 10: số đứng trước thì bé, số đứng sau thì lớn. So sánh từng số với nhau."],
    ["đọc là gì", "Đọc nhẩm các số khi đếm từ 0: không, một, hai, ba... rồi chọn cách đọc đúng."],
    ["viết là số nào", "Đọc nhẩm các số khi đếm từ 0: không, một, hai, ba... rồi tìm số có tên gọi đó."],
    ["còn thiếu", "Đọc các số liền nhau, xem đang đếm lên hay đếm xuống, rồi tìm số cần điền ở chỗ chấm."],
    ["lớn hơn|bé hơn", "Đếm từ 0 đến 10: số đứng sau thì lớn hơn, số đứng trước thì bé hơn."],
    ["", "Đếm từng vật, chạm vào mỗi vật một lần. Số đứng sau thì lớn hơn. Số 0 nghĩa là không có gì."]
  ],

  "1:lam-quen-hinh": [
    ["có mấy cạnh", "Dùng ngón tay lần theo từng cạnh của hình rồi đếm."],
    ["trong hình dưới đây", "Tìm các hình giống hình cần đếm, chấm một dấu vào mỗi hình đã đếm để không đếm sót."],
    ["đúng hay sai", "Nhớ lại số cạnh của từng hình: tam giác 3 cạnh, vuông 4 cạnh, hình tròn không có cạnh. Rồi xem câu nói có khớp không."],
    ["giống khối gì", "Khối lập phương có các mặt đều là hình vuông, giống con xúc xắc. Khối hộp chữ nhật dài như viên gạch, hộp bánh."],
    ["có dạng hình gì", "Nghĩ xem đồ vật đó có mấy cạnh hay là tròn: tròn là hình tròn, 3 cạnh là hình tam giác, 4 cạnh là hình vuông hoặc hình chữ nhật."],
    ["", "Nhìn kĩ hình: hình tròn không có cạnh, hình tam giác có 3 cạnh, hình vuông có 4 cạnh bằng nhau, hình chữ nhật có 4 cạnh (2 cạnh dài, 2 cạnh ngắn)."]
  ],

  "1:cong-tru-10": [
    ["Biết .* Vậy", "Phép cộng và phép trừ có liên quan với nhau. Dựa vào phép cộng đã cho để tìm kết quả phép trừ."],
    ["Đúng hay sai", "Tự tính phép tính đó, rồi xem kết quả em tính có giống kết quả đã cho không."],
    ["Điền dấu", "Tính phép tính trước, rồi so sánh hai số: lớn hơn dùng dấu >, bé hơn dùng dấu <, bằng nhau dùng dấu =."],
    ["tất cả", "Bài toán hỏi \"có tất cả\" thì gộp lại: dùng phép cộng. Em có thể vẽ chấm tròn hoặc đếm thêm trên ngón tay."],
    ["còn lại", "Bài toán hỏi \"còn lại\" thì bớt đi: dùng phép trừ. Em có thể vẽ chấm tròn rồi gạch bớt."],
    ["…", "Tìm số còn thiếu: nghĩ xem cộng thêm mấy (hoặc bớt đi mấy) thì được kết quả đã cho. Có thể thử từng số."],
    ["\\d+ [+−] \\d+ [+−] \\d+", "Tính từ trái sang phải: làm phép tính thứ nhất trước, rồi lấy kết quả làm tiếp phép tính thứ hai."],
    ["\\d+ \\+ \\d+ = \\?", "Phép cộng là gộp lại: bắt đầu từ số lớn hơn rồi đếm thêm, hoặc vẽ chấm tròn rồi đếm tất cả."],
    ["\\d+ − \\d+ = \\?", "Phép trừ là bớt đi: bắt đầu từ số đầu tiên rồi đếm lùi, hoặc vẽ chấm tròn rồi gạch bớt."],
    ["", "Cộng là gộp lại, trừ là bớt đi. Em có thể đếm thêm trên ngón tay hoặc vẽ chấm tròn rồi đếm."]
  ],

  "1:so-den-20": [
    ["Đếm xem", "Cứ đủ 10 vật thì tạo thành 1 chục. Đếm 1 chục trước, rồi đếm tiếp phần còn lại."],
    ["gồm 1 chục và mấy đơn vị", "Số từ 11 đến 19 có 1 chục. Số đó trừ đi 10 thì ra số đơn vị."],
    ["chục và \\d+ đơn vị là số nào", "1 chục là 10. Thêm số đơn vị vào 10 thì được số cần tìm."],
    ["liền sau", "Số liền sau là số thêm 1: đếm tiếp một số."],
    ["liền trước", "Số liền trước là số bớt 1: đếm lùi một số."],
    ["Điền dấu", "Nhìn chữ số hàng chục trước, nếu giống nhau thì so sánh hàng đơn vị. Số nào đứng sau khi đếm thì lớn hơn."],
    ["đếm thêm|đếm bớt", "Đếm thêm thì đếm tiếp lên, đếm bớt thì đếm lùi xuống. Đếm đúng số lần đề bài nói."],
    ["còn thiếu", "Đọc các số liền nhau, xem đang đếm lên hay đếm xuống, rồi tìm số ở chỗ chấm."],
    ["đọc là gì", "Số từ 11 đến 19 là \"mười\" và số đơn vị. Số 20 đọc là \"hai mươi\"."],
    ["viết là số nào", "Nghe tên số: \"mười\" là hàng chục, phần đọc tiếp theo là hàng đơn vị. Số 20 là \"hai mươi\"."],
    ["lớn nhất|bé nhất", "So sánh chữ số hàng chục trước, nếu bằng nhau thì so sánh chữ số hàng đơn vị."],
    ["ở giữa", "Đếm từ số bé đến số lớn, số nằm giữa hai số đó là số cần tìm."],
    ["", "Số từ 11 đến 19 gồm 1 chục và một vài đơn vị. Số đứng sau khi đếm thì lớn hơn."]
  ],

  "1:cong-tru-20": [
    ["Muốn tính .* tách", "Làm theo cách đã gợi ý: số thứ nhất cộng với phần đã tách để được 10, rồi cộng 10 với phần còn lại."],
    ["trước hết lấy", "Tìm số cộng với số đã cho để vừa đủ 10: nghĩ xem còn thiếu mấy nữa thì được 10."],
    ["Đúng hay sai", "Tự tính phép tính, rồi xem kết quả em tính có giống kết quả đã cho không."],
    ["Điền dấu", "Tính phép tính trước, rồi so sánh hai số: lớn hơn dùng dấu >, bé hơn dùng dấu <, bằng nhau dùng dấu =."],
    ["tất cả", "Bài toán hỏi \"có tất cả\" thì gộp lại: dùng phép cộng. Nếu cộng qua 10, tách số để đủ 10 trước."],
    ["còn lại", "Bài toán hỏi \"còn lại\" thì bớt đi: dùng phép trừ. Nếu số bị lấy đi lớn hơn số đơn vị, hãy trừ cho đủ 10 trước."],
    ["…", "Tìm số còn thiếu: nghĩ xem phải cộng thêm mấy (hoặc bớt đi mấy) thì được kết quả. Dùng phép tính ngược lại để kiểm tra."],
    ["\\d+ [+−] \\d+ [+−] \\d+", "Tính từ trái sang phải: làm phép tính thứ nhất trước, rồi lấy kết quả làm tiếp phép tính thứ hai."],
    ["\\d+ \\+ \\d+ = \\?", "Nếu cộng qua 10: tách một số để cùng số kia đủ 10, rồi cộng thêm phần còn lại. Nếu có số 10 thì cộng ngay với số đơn vị."],
    ["\\d+ − \\d+ = \\?", "Nếu trừ qua 10: trừ để về 10 trước, rồi trừ tiếp phần còn lại. Nếu trừ đi 10 hoặc trừ đi số đơn vị thì tính ngay."],
    ["", "Cộng qua 10: tách số để đủ 10 trước, rồi cộng phần còn lại. Trừ qua 10: trừ để về 10 trước, rồi trừ tiếp."]
  ],

  "1:so-den-100": [
    ["chữ số hàng", "Số có hai chữ số: chữ số bên trái là hàng chục, chữ số bên phải là hàng đơn vị."],
    ["có (một|hai) chữ số", "Số có một chữ số là từ 0 đến 9, số có hai chữ số bắt đầu từ 10. Nghĩ xem số nào bé nhất hay lớn nhất."],
    ["gồm bao nhiêu chục", "Chữ số bên trái chỉ số chục, chữ số bên phải chỉ số đơn vị. Đọc đúng thứ tự: chục trước, đơn vị sau."],
    ["chục và \\d+ đơn vị là số nào", "Viết số chục ở bên trái, số đơn vị ở bên phải: chữ số hàng chục đứng trước, chữ số hàng đơn vị đứng sau."],
    ["gồm mấy chục|chục là số nào", "Số tròn chục có chữ số hàng đơn vị là 0. Chữ số hàng chục cho biết có mấy chục."],
    ["liền sau", "Số liền sau là số thêm 1. Chú ý số có chữ số hàng đơn vị là 9 thì chữ số hàng chục tăng lên 1."],
    ["liền trước", "Số liền trước là số bớt 1. Chú ý số có chữ số hàng đơn vị là 0 thì lùi về số có chữ số hàng đơn vị là 9."],
    ["Điền dấu", "So sánh chữ số hàng chục trước. Nếu giống nhau, mới so sánh chữ số hàng đơn vị. Chữ số lớn hơn thì số lớn hơn."],
    ["lớn nhất|bé nhất", "So sánh chữ số hàng chục của các số trước. Nếu bằng nhau thì so sánh hàng đơn vị."],
    ["còn thiếu", "Xem hai số liền nhau hơn kém nhau bao nhiêu (1 hay 10), rồi tìm số ở chỗ chấm."],
    ["đọc là gì", "Đọc chữ số hàng chục trước, rồi đến hàng đơn vị. Chú ý cách đọc đặc biệt: \"mốt\" (chữ số 1 ở hàng đơn vị), \"lăm\" (chữ số 5 ở hàng đơn vị)."],
    ["viết là số nào", "Nghe phần đọc chục trước (hàng chục), phần đọc sau là hàng đơn vị rồi viết thành số có hai chữ số."],
    ["", "Số có hai chữ số gồm chục và đơn vị. So sánh chữ số hàng chục trước, nếu bằng nhau mới so sánh hàng đơn vị."]
  ],

  "1:cong-tru-100": [
    ["^\\s*\\d+0 [+−] \\d+0", "Số tròn chục: cộng hoặc trừ số chục với nhau, rồi thêm một chữ số 0 ở hàng đơn vị."],
    ["Đúng hay sai", "Tự đặt tính rồi tính phép tính đó, xem kết quả có giống kết quả đã cho không."],
    ["Điền dấu", "Tính phép tính trước, rồi so sánh hai số: so sánh chữ số hàng chục, bằng nhau thì so sánh hàng đơn vị."],
    ["tất cả", "Bài toán hỏi \"có tất cả\" thì gộp lại: dùng phép cộng. Đặt tính cho thẳng cột đơn vị với đơn vị, chục với chục."],
    ["còn lại", "Bài toán hỏi \"còn lại\" thì bớt đi: dùng phép trừ. Đặt tính cho thẳng cột rồi trừ từ phải sang trái."],
    ["…", "Tìm số còn thiếu: dùng phép tính ngược lại. Lấy kết quả trừ đi số đã biết, hoặc lấy số đã biết cộng với kết quả khi tìm số ở đầu phép trừ."],
    ["\\d+ \\+ \\d+ = \\?", "Đặt tính thẳng cột. Cộng hàng đơn vị với hàng đơn vị trước, rồi cộng hàng chục với hàng chục."],
    ["\\d+ − \\d+ = \\?", "Đặt tính thẳng cột. Trừ hàng đơn vị với hàng đơn vị trước, rồi trừ hàng chục với hàng chục."],
    ["", "Đặt tính theo cột: đơn vị cộng (trừ) đơn vị, chục cộng (trừ) chục. Làm từ phải sang trái."]
  ],

  "1:do-do-dai": [
    ["Điền dấu", "Chỉ cần so sánh hai số đo: số nào lớn hơn thì dài hơn. Dùng dấu >, <, =."],
    ["đơn vị thích hợp", "Nghĩ xem vật đó dài khoảng bằng gang tay hay bao nhiêu thước. Đơn vị đo độ dài ở lớp 1 là xăng-ti-mét (cm)."],
    ["Thanh nào", "Mỗi ô dài 1 cm. Đếm số ô của từng thanh, thanh nào có nhiều ô hơn thì dài hơn."],
    ["Mỗi ô", "Mỗi ô dài 1 cm. Đếm số ô thì được số cm."],
    ["vạch", "Nhìn hai đầu của vật trên thước. Lấy số ở vạch đầu bên phải trừ đi số ở vạch đầu bên trái, hoặc đếm số khoảng cách 1 cm."],
    ["dài hơn .* bao nhiêu cm", "So sánh hai độ dài: lấy số lớn bớt đi số bé (phép trừ) để biết dài hơn mấy xăng-ti-mét."],
    ["Nối", "Nối hai đoạn lại thành một đoạn dài hơn thì dùng phép cộng."],
    ["cắt", "Cắt đi một đoạn thì đoạn còn lại ngắn đi: dùng phép trừ."],
    ["nhất", "So sánh các số đo bằng cm: số nào lớn nhất thì dài nhất, số nào bé nhất thì ngắn nhất."],
    ["hơn", "So sánh hai số đo bằng cm: số lớn hơn là vật dài hơn, số bé hơn là vật ngắn hơn."],
    ["", "Đặt vạch 0 của thước trùng với đầu vật, đọc số ở đầu kia. Dài hơn là có số cm lớn hơn."]
  ],

  "1:xem-gio": [
    ["mấy ngày", "Đọc lần lượt các ngày trong tuần theo thứ tự: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật, rồi đếm."],
    ["giờ nữa|Cách đây", "Sau mấy giờ nữa thì đếm tiếp lên, cách đây mấy giờ thì đếm lùi lại. Em có thể dùng phép cộng hoặc phép trừ."],
    ["kim dài chỉ số mấy", "Nhớ: giờ đúng thì kim dài chỉ đúng vào số 12."],
    ["kim ngắn[^?]*số mấy", "Kim ngắn chỉ giờ. Giờ là mấy thì kim ngắn chỉ đúng vào số đó."],
    ["sớm hơn|muộn hơn", "Số giờ bé hơn thì sớm hơn, số giờ lớn hơn thì muộn hơn. So sánh hai số giờ."],
    ["thứ mấy|là ngày nào|Hôm nay|Ngày mai", "Nhớ thứ tự các ngày: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật, rồi lại thứ Hai. Ngày mai là ngày đứng sau, hôm qua là ngày đứng trước."],
    ["", "Kim ngắn chỉ giờ, kim dài chỉ phút. Giờ đúng thì kim dài chỉ số 12, kim ngắn chỉ vào số giờ."]
  ],

  "1:bai-toan-co-loi-van": [
    ["Phép tính nào", "Xem bài toán nói \"thêm vào\" (phép cộng) hay \"bớt đi\" (phép trừ), rồi chọn phép tính đúng với các số trong đề."],
    ["lúc đầu", "Lúc đầu là số chưa thêm. Biết số sau khi thêm và số đã thêm thì làm phép trừ để tìm số lúc đầu."],
    ["Ai có nhiều", "So sánh hai số: bạn có số lớn hơn thì có nhiều hơn."],
    ["Hỏi[^?]*(nhiều|ít) hơn", "Tìm xem ai có nhiều hơn rồi lấy số lớn trừ số bé để biết hơn mấy."],
    ["một số[^?]*thì còn", "Lúc đầu có bao nhiêu, còn lại bao nhiêu. Lấy số lúc đầu trừ số còn lại thì biết đã bớt đi mấy."],
    ["có nhiều hơn", "\"Nhiều hơn\" thì làm phép cộng: lấy số của bạn thứ nhất cộng với số nhiều hơn."],
    ["có ít hơn", "\"Ít hơn\" thì làm phép trừ: lấy số của bạn thứ nhất trừ số ít hơn."],
    ["bạn nữ", "Gộp hai nhóm thì cộng. Biết cả lớp và một nhóm, tìm nhóm còn lại thì làm phép trừ."],
    ["Rổ thứ nhất", "Gộp hai rổ lại thì dùng phép cộng. Các số tròn chục: cộng số chục với nhau rồi thêm 0."],
    ["tất cả", "Bài toán hỏi \"có tất cả\" thì gộp lại: dùng phép cộng. Em viết phép tính rồi trả lời."],
    ["còn lại", "Bài toán hỏi \"còn lại\" thì bớt đi: dùng phép trừ. Em viết phép tính rồi trả lời."],
    ["", "Đọc kĩ đề: \"thêm, tất cả, nhiều hơn\" thường là phép cộng; \"bớt, còn lại, ít hơn\" thường là phép trừ."]
  ],

  "1:nc-quy-luat": [
    ["Quy luật: cộng", "Làm đúng theo quy luật đã cho: cộng một số rồi cộng số khác, cứ thế lặp lại. Xem số cuối cùng thuộc bước nào."],
    ["lặp lại", "Tìm nhóm số lặp lại: nhóm đó bắt đầu từ đâu và kết thúc ở đâu. Rồi viết tiếp theo nhóm đó."],
    ["Hình nào", "Tìm nhóm hình lặp đi lặp lại, rồi xem hình tiếp theo thuộc vị trí nào trong nhóm."],
    ["tiếp theo", "Xem hai số liền nhau hơn hay kém nhau bao nhiêu, rồi viết số tiếp theo cùng cách đó."],
    ["còn thiếu", "Xem hai số liền nhau hơn hay kém nhau bao nhiêu, rồi tìm số thích hợp ở chỗ chấm."],
    ["", "Nhìn các số (hình) liền nhau xem mỗi lần tăng hay giảm bao nhiêu, hoặc hình nào lặp lại, rồi viết tiếp."]
  ],

  "1:nc-so-bi-che": [
    ["Hỏi .* bằng mấy", "Mỗi hình thay cho một số. Dùng phép tính đầu để tìm hình giống nhau, rồi dùng phép tính thứ hai để tìm hình còn lại."],
    ["□ \\+ □", "Hai ô giống nhau cùng thay cho một số. Nghĩ xem số nào cộng với chính nó thì bằng kết quả."],
    ["= \\d+ \\+ \\d+|\\d+ \\+ \\d+ = □", "Tính vế bên đã biết trước, rồi tìm số còn thiếu ở vế bên kia (dùng phép trừ)."],
    ["^\\s*\\d+ − \\d+ − □", "Tính phép trừ đầu tiên trước. Rồi nghĩ xem phải trừ đi mấy nữa để được kết quả."],
    ["□ \\+ \\d+ \\+ \\d+", "Cả hai số đã biết là số được thêm vào. Lấy kết quả trừ lần lượt từng số đó."],
    ["□ \\+ \\d+ =|\\+ □ =", "Tìm số bị che bằng phép trừ: lấy kết quả trừ đi số đã biết. Rồi thử lại bằng phép cộng."],
    ["□ − \\d+ =", "Số bị che trừ đi số đã biết được kết quả, nên lấy kết quả cộng với số đã biết."],
    ["\\d+ − □ =", "Lấy số ban đầu trừ đi kết quả để biết số đã bớt đi. Rồi thử lại bằng phép trừ."],
    ["", "Dùng phép tính ngược lại: nếu ô bị che bị cộng thì dùng phép trừ, nếu ô bị che bị trừ thì dùng phép cộng. Rồi thử lại."]
  ],

  "1:nc-dien-dau-tinh-nhanh": [
    ["Chọn hai dấu", "Thử từng cặp dấu: tính từ trái sang phải, phép tính đầu tiên trước. Chọn cặp dấu cho kết quả đúng như đề."],
    ["Chọn dấu", "Hai số ở hai bên của dấu cho kết quả đã biết. Thử dấu + hoặc −, xem kết quả nào đúng."],
    ["Điền dấu", "Tính từng phép tính ở hai vế trước, rồi so sánh hai kết quả."],
    ["\\d+ \\+ (\\d+) − \\1\\b|\\d+ − (\\d+) \\+ \\2\\b", "Thêm một số rồi bớt đúng số đó (hoặc ngược lại) thì không thay đổi gì."],
    ["Tính nhanh", "Tìm hai số cộng với nhau được 10, cộng hai số đó trước rồi cộng với số còn lại."],
    ["^Tính: ", "Tính lần lượt từ trái sang phải, mỗi lần làm một phép tính. Viết kết quả từng bước."],
    ["", "Thử điền dấu + hoặc − rồi tính, xem kết quả có đúng không. Tính từ trái sang phải."]
  ],

  "1:nc-lon-be-xep-thu-tu": [
    ["Số đứng thứ", "Xếp các số từ bé đến lớn trước, rồi đếm từ số bé nhất để tìm số ở vị trí đề hỏi."],
    ["Xếp các số", "So sánh chữ số hàng chục trước, bằng nhau thì so sánh hàng đơn vị. Tìm số bé nhất (hoặc lớn nhất), viết ra, rồi làm tiếp với các số còn lại."],
    ["hai chữ số 0 và", "Chữ số 0 không thể đứng đầu một số có hai chữ số. Hãy đặt chữ số khác 0 ở hàng chục."],
    ["Dùng hai chữ số", "Thử xếp hai chữ số theo hai cách rồi so sánh. Số lớn nhất thì chữ số lớn hơn đứng hàng chục, số bé nhất thì chữ số bé hơn đứng hàng chục."],
    ["bao nhiêu số", "Viết lần lượt các số ngay sau số bé cho đến số ngay trước số lớn rồi đếm. Không tính hai số đã cho."],
    ["Phép tính nào", "Tính kết quả của từng phép tính, rồi so sánh các kết quả."],
    ["hàng chục là", "Chữ số hàng chục đã biết. Chọn chữ số hàng đơn vị lớn nhất (hoặc bé nhất) có thể."],
    ["Số nào", "So sánh chữ số hàng chục trước, bằng nhau mới so sánh hàng đơn vị. Số lớn nhất hoặc bé nhất là số đề hỏi."],
    ["", "Nhìn chữ số hàng chục trước. Tìm số lớn nhất (bé nhất) rồi gạch đi, làm tiếp với các số còn lại."]
  ],

  "1:nc-hon-kem-hai-buoc": [
    ["cần thêm", "Muốn hai bạn có số bằng nhau thì xem bạn có ít hơn thiếu mấy: lấy số lớn trừ số bé."],
    ["ba rổ", "Có ba nhóm thì cộng lần lượt: cộng hai nhóm đầu trước, rồi cộng thêm nhóm thứ ba."],
    ["cam và táo", "Tìm số táo trước bằng phép trừ. Rồi so sánh số táo với số cam: lấy số lớn trừ số bé."],
    ["Trong hộp", "Hai loại cùng trong hộp: cộng lại để biết số lúc đầu. Sau đó lấy ra thì trừ đi."],
    ["nhiều hơn[^?]*ít hơn", "Bước 1: tính số của bạn thứ hai (nhiều hơn thì cộng). Bước 2: tính số của bạn thứ ba (ít hơn thì trừ)."],
    ["nhiều hơn[^?]*cả hai", "Bước 1: tìm số của bạn nhiều hơn (cộng). Bước 2: cộng số của hai bạn lại."],
    ["ít hơn[^?]*cả hai", "Bước 1: tìm số của bạn ít hơn (trừ). Bước 2: cộng số của hai bạn lại."],
    [", rồi ", "Làm lần lượt từng bước: thêm vào thì cộng, rồi bớt đi thì trừ. Dùng kết quả bước đầu để làm bước sau."],
    ["", "Chia bài toán thành hai bước: tính số chưa biết thứ nhất, rồi dùng nó để tính tiếp."]
  ],

  "1:nc-vi-tri-thu-tu": [
    ["phải sang trái", "Đếm các con vật từ phía bên phải: con ở ngoài cùng bên phải là thứ nhất, rồi đếm tiếp sang trái đến con cần tìm."],
    ["trái sang phải", "Đếm các con vật từ phía bên trái: con ở ngoài cùng bên trái là thứ nhất, rồi đếm tiếp sang phải đến con cần tìm."],
    ["đầu hàng và đứng thứ", "Bạn đó được đếm hai lần, một lần từ đầu hàng và một lần từ cuối hàng. Vẽ hàng người ra giấy để dễ thấy."],
    ["Hỏi giữa", "Các bạn ở giữa là các bạn có vị trí nằm sau bạn đầu và trước bạn kia. Không tính hai bạn đó."],
    ["đứng ngay", "Đứng ngay sau thì vị trí lớn hơn 1, đứng ngay trước thì vị trí bé hơn 1."],
    ["về đích", "Ai về đích trước thì đứng thứ nhất. Sắp xếp các bạn theo thứ tự \"trước, rồi đến sau\"."],
    ["tầng", "Vẽ các tầng thành một cột rồi ghi số. Đếm xem từ tầng đang ở lên đến tầng cuối cùng cách mấy tầng."],
    ["mấy bạn đứng (trước|sau)", "Các bạn đứng trước là các bạn từ đầu hàng đến ngay trước bạn đó. Các bạn đứng sau là các bạn từ ngay sau bạn đó đến cuối hàng."],
    ["cuối hàng\\?", "Hàng có bao nhiêu bạn, bạn đó đứng thứ mấy từ đầu hàng? Đếm số bạn đứng sau bạn đó rồi thêm 1 (tính cả bạn đó) sẽ được vị trí từ cuối hàng."],
    ["", "Vẽ các bạn thành một hàng, ghi số thứ tự dưới mỗi bạn. Đếm từ phía đề bài nói."]
  ]
});
