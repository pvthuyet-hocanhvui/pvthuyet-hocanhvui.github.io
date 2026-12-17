/* Tin học lớp 5 – câu hỏi bổ sung (phần 1) */
EXT.items("tin", 5, "internet-an-toan", [
  { q: "Thông tin nào sau đây là thông tin cá nhân?", choices: ["Màu sắc yêu thích", "Tên một bộ phim hoạt hình", "Họ tên, ngày sinh và số điện thoại"], a: 2, explain: "Họ tên, ngày sinh, số điện thoại cho biết em là ai nên cần được bảo vệ.", emoji: "🪪" },
  { q: "Em ghi mật khẩu vào giấy rồi dán lên màn hình máy tính để khỏi quên. Cách làm này an toàn đúng hay sai?", choices: ["Đúng", "Sai"], a: 1, explain: "Ai nhìn thấy cũng có thể biết mật khẩu, nên cách làm này không an toàn.", emoji: "📝" },
  { q: "Họ tên, ngày sinh, địa chỉ, số điện thoại của em gọi chung là thông tin gì? (gõ 1 từ)", answer: "cá nhân", alts: ["ca nhan", "thông tin cá nhân"], explain: "Đó là thông tin cá nhân, cần giữ kín với người lạ." },
  { q: "Một người bạn trên mạng nhắn xin em gửi ảnh riêng tư của em. Em nên làm gì?", choices: ["Gửi ngay vì là bạn", "Từ chối và báo cho bố mẹ hoặc thầy cô", "Gửi ảnh của người khác thay thế"], a: 1, explain: "Ảnh riêng tư dễ bị lợi dụng, em cần từ chối và báo người lớn.", emoji: "🙅" },
  { q: "Em nhận được lời mời kết bạn từ một người em không quen biết. Em nên làm gì?", choices: ["Chấp nhận ngay để có thêm bạn", "Hỏi ý kiến người lớn và không chấp nhận nếu không quen", "Gửi cho người đó địa chỉ nhà"], a: 1, explain: "Chỉ kết bạn với người em biết rõ để tránh gặp người xấu.", emoji: "👤" },
  { q: "Tin giả là loại tin như thế nào?", choices: ["Tin sai sự thật nhưng được lan truyền như thật", "Tin do người nổi tiếng đăng", "Tin có nhiều hình ảnh đẹp"], a: 0, explain: "Tin giả là tin không đúng sự thật, dễ gây hiểu lầm cho nhiều người.", emoji: "📰" },
  { q: "Ngồi nhìn màn hình quá lâu liên tục, bộ phận nào của cơ thể dễ bị mệt mỏi nhất? (gõ 1 từ)", answer: "mắt", alts: ["mat", "đôi mắt"], explain: "Nhìn màn hình lâu làm mắt mỏi, nên em cần nghỉ ngơi sau mỗi lúc học.", emoji: "👀" },
  { q: "Em thấy một bạn trong lớp bị chê bai, chế giễu trên mạng. Em nên làm gì?", choices: ["Bình luận cười theo", "An ủi bạn và báo cho thầy cô hoặc bố mẹ", "Chia sẻ bài đăng cho nhiều người xem"], a: 1, explain: "Em không cổ vũ hành vi xấu mà cần giúp bạn và báo người lớn.", emoji: "🤝" },
  { q: "Dòng “Nguồn: …” ghi dưới một bức ảnh hay bài viết có ý nghĩa gì?", choices: ["Cho biết thông tin lấy từ đâu và tôn trọng tác giả", "Để trang trí cho đẹp", "Cho biết bài đã bị xóa"], a: 0, explain: "Ghi nguồn giúp người đọc kiểm chứng và là cách tôn trọng bản quyền.", emoji: "🔖" },
  { q: "Một trò chơi trên mạng ghi “Dành cho người từ 16 tuổi trở lên”. Em 11 tuổi nên làm gì?", choices: ["Chơi lén khi bố mẹ không biết", "Chọn trò chơi phù hợp với lứa tuổi của mình", "Khai tăng tuổi để được chơi"], a: 1, explain: "Mức độ tuổi giúp em tránh nội dung không phù hợp.", emoji: "🎮" },
  { q: "Tin nhắn ghi: “Hãy chuyển tiếp tin này cho 10 người, nếu không em sẽ gặp xui xẻo”. Em nên làm gì?", choices: ["Chuyển tiếp ngay cho 10 bạn", "Không chuyển tiếp vì đây thường là tin dọa dẫm vô căn cứ", "Tin và làm theo cho chắc"], a: 1, explain: "Những tin dọa dẫm kêu gọi chuyển tiếp thường là tin vô căn cứ.", emoji: "⛓️" },
  { q: "Việc cập nhật phần mềm và hệ điều hành thường xuyên giúp ích gì?", choices: ["Làm máy tính có thêm màn hình", "Sửa lỗi và hạn chế các lỗ hổng mà kẻ xấu có thể lợi dụng", "Làm mật khẩu tự đổi"], a: 1, explain: "Bản cập nhật thường vá các lỗi bảo mật của phần mềm.", emoji: "🔄" }
]);

EXT.items("tin", 5, "thu-dien-tu", [
  { q: "Trong địa chỉ thư điện tử binh@truong.edu.vn, phần “binh” (trước ký hiệu @) là gì?", choices: ["Tên miền của nhà cung cấp dịch vụ", "Tên tài khoản của người dùng", "Chủ đề của thư"], a: 1, explain: "Phần trước @ là tên tài khoản, phần sau @ là tên miền.", emoji: "📧" },
  { q: "Thư điện tử có thể gửi kèm ảnh, tài liệu, đúng hay sai?", choices: ["Sai", "Đúng"], a: 1, explain: "Em có thể đính kèm ảnh, tài liệu hay tệp khác khi gửi thư.", emoji: "📎" },
  { q: "Thư điện tử còn được gọi tắt bằng tên tiếng Anh nào? (gõ 1 từ)", answer: "email", alts: ["e-mail", "mail", "thư điện tử"], explain: "Email là cách gọi quen thuộc của thư điện tử.", emoji: "💌" },
  { q: "Muốn viết một thư mới, em bấm nút nào?", choices: ["Soạn thư (Compose)", "Thùng rác", "Đăng xuất"], a: 0, explain: "Nút Soạn thư mở khung để viết thư mới.", emoji: "✍️" },
  { q: "Em đang soạn dở một thư thì phải nghỉ, chưa gửi. Thư thường được lưu ở thư mục nào?", choices: ["Hộp thư đến", "Thư đã gửi", "Thư nháp"], a: 2, explain: "Thư nháp lưu những thư đã soạn nhưng chưa gửi đi.", emoji: "🗒️" },
  { q: "Thư mới soạn dở chưa gửi thường được lưu ở thư mục nào? (gõ 2 từ)", answer: "thư nháp", alts: ["thu nhap", "nháp", "thư nhap"], explain: "Thư nháp giúp em soạn tiếp vào lúc khác." },
  { q: "Địa chỉ thư điện tử nào dưới đây viết sai?", choices: ["an.pham@school.edu.vn", "minh@gmail.com", "hoa@@gmail.com"], a: 2, explain: "Địa chỉ thư chỉ có một ký hiệu @ giữa tên tài khoản và tên miền.", emoji: "❌" },
  { q: "Em muốn nộp bài làm cho cô giáo bằng thư điện tử. Trước tiên em cần biết gì?", choices: ["Địa chỉ thư điện tử của cô giáo", "Số giày của cô giáo", "Tên loại máy tính của cô"], a: 0, explain: "Cần có địa chỉ email của người nhận thì mới gửi được thư.", emoji: "👩‍🏫" },
  { q: "Em đã chọn tệp đính kèm xong. Trước khi bấm Gửi, em nên làm gì?", choices: ["Tắt máy ngay", "Kiểm tra tệp đã được đính kèm đúng chưa", "Xóa nội dung thư"], a: 1, explain: "Kiểm tra giúp tránh gửi thiếu hoặc gửi nhầm tệp.", emoji: "🔍" },
  { q: "Em nhận được một thư rác. Việc làm đúng là gì?", choices: ["Mở mọi đường dẫn trong thư để xem", "Không bấm vào đường dẫn và xóa thư hoặc báo là thư rác", "Gửi thư cho tất cả bạn bè"], a: 1, explain: "Thư rác có thể chứa nội dung lừa đảo hoặc vi rút.", emoji: "🚯" },
  { q: "Ký hiệu nào ngăn cách tên tài khoản và tên miền trong địa chỉ thư điện tử? (gõ ký hiệu)", answer: "@", alts: ["a còng", "a cong"], explain: "Ký hiệu @ nằm giữa tên tài khoản và tên miền." },
  { q: "Cuối một thư gửi thầy cô, em nên làm gì?", choices: ["Không ghi gì cả", "Ghi lời cảm ơn và tên của mình", "Chỉ ghi mật khẩu"], a: 1, explain: "Lời cảm ơn và tên người gửi giúp thư lịch sự, rõ ràng.", emoji: "🙏" }
]);

EXT.items("tin", 5, "tim-kiem-thong-tin", [
  { q: "Trong các tên sau, tên nào là máy tìm kiếm?", choices: ["Paint", "Excel", "Bing"], a: 2, explain: "Bing là máy tìm kiếm giống như Google.", emoji: "🔎" },
  { q: "Em muốn biết diện tích đảo Phú Quốc. Từ khóa nào phù hợp nhất?", choices: ["diện tích đảo Phú Quốc", "đảo", "đi chơi biển"], a: 0, explain: "Từ khóa nêu đúng điều cần biết giúp kết quả sát hơn.", emoji: "🏝️" },
  { q: "Chrome, Edge, Firefox là các phần mềm gì? (gõ 2 từ)", answer: "trình duyệt", alts: ["trinh duyet", "trình duyệt web"], explain: "Đó là các trình duyệt web dùng để xem trang web." },
  { q: "Mọi thông tin tìm thấy trên Internet đều đúng, đúng hay sai?", choices: ["Đúng", "Sai"], a: 1, explain: "Trên Internet có cả thông tin sai nên cần kiểm tra trước khi tin.", emoji: "⚠️" },
  { q: "Dấu hiệu nào cho thấy một bài viết đáng tin cậy hơn?", choices: ["Không có tên tác giả", "Có tác giả, ngày đăng và nêu rõ nguồn", "Chỉ có tiêu đề giật gân"], a: 1, explain: "Bài viết rõ tác giả, thời gian, nguồn dễ kiểm chứng hơn.", emoji: "📑" },
  { q: "Tìm kiếm ra quá nhiều kết quả không liên quan. Em nên làm gì?", choices: ["Thêm từ khóa cụ thể hơn", "Gõ lại đúng một chữ cái", "Tắt máy tính"], a: 0, explain: "Từ khóa cụ thể hơn sẽ thu hẹp kết quả.", emoji: "🎯" },
  { q: "Khi xem trang web, cửa sổ quảng cáo lạ liên tục bật lên. Em nên làm gì?", choices: ["Bấm vào mọi quảng cáo", "Đóng lại, không bấm vào quảng cáo lạ", "Nhập thông tin cá nhân vào quảng cáo"], a: 1, explain: "Quảng cáo lạ có thể dẫn đến trang nguy hiểm.", emoji: "🪟" },
  { q: "Em đang xem một trang web và muốn quay về trang vừa xem trước đó. Em bấm nút nào của trình duyệt? (gõ 2 từ)", answer: "quay lại", alts: ["quay lai", "back"], explain: "Nút Quay lại đưa em về trang đã xem ngay trước đó." },
  { q: "Kết quả đầu tiên trên trang tìm kiếm luôn đúng nhất, đúng hay sai?", choices: ["Sai", "Đúng"], a: 0, explain: "Thứ tự kết quả không bảo đảm thông tin đúng, vẫn cần kiểm tra.", emoji: "🥇" },
  { q: "Em muốn lưu lại một trang web hay để mở lại nhanh lần sau. Em dùng chức năng nào?", choices: ["Xóa lịch sử", "Đánh dấu trang (Dấu trang yêu thích)", "Đóng trình duyệt"], a: 1, explain: "Đánh dấu trang giúp mở lại trang quen thuộc nhanh chóng.", emoji: "⭐" },
  { q: "Khi dùng thông tin tìm được vào bài làm của mình, cách làm tốt nhất là gì?", choices: ["Chép nguyên văn không ghi nguồn", "Viết lại bằng lời của mình và ghi rõ nguồn", "Đổi tên tác giả thành tên em"], a: 1, explain: "Viết lại bằng lời mình và ghi nguồn là cách làm trung thực.", emoji: "✍️" },
  { q: "Sau khi gõ từ khóa vào ô tìm kiếm, em nhấn phím nào để bắt đầu tìm? (gõ tên phím)", answer: "Enter", alts: ["enter", "phím enter"], explain: "Nhấn Enter (hoặc bấm nút tìm kiếm) để máy bắt đầu tìm." }
]);

EXT.items("tin", 5, "may-tinh-tep-thu-muc", [
  { q: "Phần cứng của máy tính là gì?", choices: ["Các chương trình giúp máy làm việc", "Các thiết bị vật lí cấu thành máy tính", "Các tệp ảnh trong máy"], a: 1, explain: "Phần cứng là những thiết bị em có thể nhìn thấy và chạm vào.", emoji: "🖥️" },
  { q: "Phần mềm máy tính là gì?", choices: ["Các chương trình điều khiển máy tính thực hiện công việc", "Chiếc bàn đặt máy tính", "Dây điện nối với máy"], a: 0, explain: "Phần mềm là các chương trình giúp máy tính làm việc.", emoji: "🧩" },
  { q: "Bộ xử lí trung tâm (CPU) có vai trò gì?", choices: ["Phát âm thanh ra ngoài", "Xử lí thông tin, được ví như “bộ não” của máy tính", "In văn bản ra giấy"], a: 1, explain: "CPU thực hiện các tính toán và điều khiển hoạt động của máy.", emoji: "🧠" },
  { q: "Bộ xử lí trung tâm của máy tính được viết tắt bằng ba chữ cái nào? (gõ 3 chữ cái)", answer: "CPU", alts: ["cpu"], explain: "CPU là từ viết tắt của bộ xử lí trung tâm." },
  { q: "Tệp có đuôi .mp3 thường là loại tệp nào?", choices: ["Tệp ảnh", "Tệp văn bản", "Tệp âm thanh"], a: 2, explain: "MP3 là định dạng tệp âm thanh phổ biến.", emoji: "🎵" },
  { q: "Trong cùng một thư mục, có thể có hai tệp cùng tên và cùng đuôi, đúng hay sai?", choices: ["Đúng", "Sai"], a: 1, explain: "Trong cùng một thư mục, mỗi tệp phải có tên khác nhau.", emoji: "🗂️" },
  { q: "Micro là thiết bị gì?", choices: ["Thiết bị vào, đưa âm thanh vào máy tính", "Thiết bị ra, đưa chữ ra giấy", "Thiết bị lưu trữ dữ liệu"], a: 0, explain: "Micro thu âm thanh để đưa vào máy tính.", emoji: "🎤" },
  { q: "Trong ba đơn vị KB, MB, GB, đơn vị nào lớn nhất? (gõ tên đơn vị)", answer: "GB", alts: ["gb"], explain: "1 GB lớn hơn 1 MB, và 1 MB lớn hơn 1 KB.", emoji: "📏" },
  { q: "Em muốn sao chép một tệp vào USB. Thứ tự các bước nào đúng?", choices: ["Dán vào USB → Chọn tệp → Sao chép", "Chọn tệp → Sao chép → Mở USB rồi dán", "Mở USB → Xóa tệp → Dán"], a: 1, explain: "Phải chọn và sao chép tệp trước, rồi mới dán vào nơi đích.", emoji: "💾" },
  { q: "Di chuyển tệp (Cắt rồi Dán) khác sao chép tệp ở điểm nào?", choices: ["Tệp không còn ở vị trí cũ nữa", "Tệp bị đổi tên", "Tệp biến thành thư mục"], a: 0, explain: "Cắt rồi dán chuyển tệp sang nơi mới, còn sao chép giữ lại cả bản gốc.", emoji: "✂️" },
  { q: "Muốn di chuyển một tệp sang thư mục khác, em dùng lệnh Cắt rồi lệnh gì? (gõ 1 từ)", answer: "dán", alts: ["dan", "paste"], explain: "Cắt rồi Dán sẽ chuyển tệp sang vị trí mới." },
  { q: "Máy tính xách tay có ưu điểm nổi bật nào?", choices: ["Gọn nhẹ, dễ mang đi và có pin", "Không bao giờ cần điện", "Không cần màn hình"], a: 0, explain: "Máy tính xách tay nhỏ gọn và dùng được bằng pin.", emoji: "💻" }
]);

EXT.items("tin", 5, "soan-thao-van-ban", [
  { q: "Phần giao nhau của một hàng và một cột trong bảng gọi là gì? (gõ 1 từ)", answer: "ô", alts: ["o", "ô bảng"], explain: "Hàng và cột cắt nhau tạo thành một ô." },
  { q: "Muốn bắt đầu một đoạn văn bản mới, em nhấn phím nào?", choices: ["Enter", "Esc", "Caps Lock"], a: 0, explain: "Phím Enter xuống dòng và tạo đoạn mới.", emoji: "↵" },
  { q: "Tổ hợp phím Ctrl + X dùng để làm gì?", choices: ["Lưu tệp", "Cắt nội dung đã chọn", "In tài liệu"], a: 1, explain: "Ctrl + X là lệnh Cắt; sau đó có thể dán ở nơi khác.", emoji: "✂️" },
  { q: "Phím Backspace xóa ký tự ở vị trí nào so với con trỏ?", choices: ["Ký tự bên phải con trỏ", "Ký tự bên trái con trỏ", "Cả dòng"], a: 1, explain: "Backspace xóa ký tự đứng trước con trỏ, Delete xóa ký tự đứng sau.", emoji: "⌫" },
  { q: "Nút U trên thanh định dạng chữ dùng để làm gì?", choices: ["Gạch chân chữ", "Chữ nghiêng", "Chữ đậm"], a: 0, explain: "Nút U (Underline) tạo chữ gạch chân.", emoji: "🔤" },
  { q: "Căn đều hai bên giúp đoạn văn bản như thế nào?", choices: ["Chữ dồn hết vào giữa", "Lề trái và lề phải của đoạn đều thẳng", "Chỉ lề trái thẳng"], a: 1, explain: "Căn đều hai bên làm cả hai lề của đoạn thẳng hàng.", emoji: "📐" },
  { q: "Tổ hợp phím nào dùng để chọn toàn bộ nội dung văn bản? (gõ: Ctrl + A)", answer: "Ctrl + A", alts: ["ctrl+a", "ctrl a", "ctrl + a"], explain: "Ctrl + A chọn tất cả nội dung trong văn bản." },
  { q: "Có thể chèn hình ảnh từ một tệp trên máy tính vào văn bản, đúng hay sai?", choices: ["Sai", "Đúng"], a: 1, explain: "Lệnh Chèn hình ảnh cho phép lấy ảnh từ tệp trên máy.", emoji: "🖼️" },
  { q: "Em muốn trình bày thời khóa biểu của lớp thật gọn gàng. Nên dùng cách nào?", choices: ["Gõ các chữ dính liền nhau", "Tạo một bảng gồm hàng và cột", "Chèn nhiều hình ảnh"], a: 1, explain: "Bảng giúp sắp xếp thông tin theo hàng, cột rõ ràng.", emoji: "📅" },
  { q: "Sau khi soạn xong văn bản, việc nên làm trước khi nộp là gì?", choices: ["Đọc lại để sửa lỗi chính tả và trình bày", "Tắt máy ngay không lưu", "Xóa hết rồi gõ lại"], a: 0, explain: "Đọc lại giúp phát hiện và sửa lỗi.", emoji: "👓" },
  { q: "Muốn gõ chữ cái in hoa, em giữ phím nào trong khi gõ chữ cái đó? (gõ tên phím)", answer: "Shift", alts: ["shift", "phím shift"], explain: "Giữ Shift rồi gõ chữ cái sẽ được chữ in hoa." },
  { q: "Vạch nhỏ nhấp nháy trong văn bản cho biết điều gì?", choices: ["Văn bản bị lỗi", "Vị trí chữ sẽ xuất hiện khi em gõ", "Văn bản đã được lưu"], a: 1, explain: "Con trỏ soạn thảo chỉ vị trí sẽ gõ chữ tiếp theo.", emoji: "✏️" }
]);

EXT.items("tin", 5, "trinh-chieu", [
  { q: "Mỗi trang của một bài trình chiếu gọi là gì? (gõ 2 từ)", answer: "trang chiếu", alts: ["trang chieu", "slide"], explain: "Bài trình chiếu gồm nhiều trang chiếu." },
  { q: "Khi đang trình chiếu, em nhấn phím nào để sang trang chiếu kế tiếp?", choices: ["Esc", "Mũi tên phải", "F1"], a: 1, explain: "Phím mũi tên phải (hoặc Enter) chuyển sang trang chiếu tiếp theo.", emoji: "➡️" },
  { q: "Một trang chiếu có quá nhiều chữ. Em nên sửa thế nào?", choices: ["Giữ ý chính ngắn gọn và thêm hình minh họa", "Thu nhỏ chữ cho vừa trang", "Thêm nhiều chữ nữa"], a: 0, explain: "Trang chiếu cần ngắn gọn, dễ nhìn.", emoji: "✂️" },
  { q: "Mục đích chính của bài trình chiếu là gì?", choices: ["Giúp trình bày ý tưởng cho người nghe dễ hiểu", "Thay thế hoàn toàn người thuyết trình", "Để trang trí máy tính"], a: 0, explain: "Bài trình chiếu hỗ trợ người nói truyền đạt nội dung rõ ràng.", emoji: "🎤" },
  { q: "Khi thuyết trình, em nên đọc nguyên văn mọi chữ trên trang chiếu, đúng hay sai?", choices: ["Đúng", "Sai"], a: 1, explain: "Em nên nói bằng lời của mình, chỉ dùng trang chiếu làm điểm tựa.", emoji: "🗣️" },
  { q: "Trang cuối của bài trình chiếu thường có nội dung gì?", choices: ["Lời cảm ơn hoặc phần kết", "Tên tệp trên máy", "Mật khẩu máy tính"], a: 0, explain: "Trang cuối thường là lời cảm ơn hoặc tóm tắt kết luận.", emoji: "🙏" },
  { q: "Muốn xóa một trang chiếu đã chọn, em nhấn phím nào? (gõ tên phím)", answer: "Delete", alts: ["delete", "phím delete", "del"], explain: "Chọn trang chiếu rồi nhấn Delete để xóa." },
  { q: "Một bài trình chiếu có 5 trang chiếu. Em thêm 3 trang chiếu mới thì bài có bao nhiêu trang? (gõ số)", answer: "8", alts: ["8 trang"], explain: "5 + 3 = 8 trang chiếu." },
  { q: "Em chèn một video vào trang chiếu. Video nên như thế nào?", choices: ["Thật dài và không liên quan", "Ngắn và liên quan đến nội dung", "Phát tiếng rất to"], a: 1, explain: "Video ngắn, đúng nội dung sẽ giúp người xem hiểu bài hơn.", emoji: "🎬" },
  { q: "Khi thuyết trình trước lớp, em nên làm gì?", choices: ["Quay lưng và nói thầm", "Nhìn người nghe và nói to, rõ ràng", "Chỉ nhìn xuống sàn"], a: 1, explain: "Nói rõ và nhìn người nghe làm bài thuyết trình hấp dẫn hơn.", emoji: "👥" },
  { q: "Cách phối màu nào dưới đây khó đọc nhất?", choices: ["Chữ vàng nhạt trên nền trắng", "Chữ đen trên nền trắng", "Chữ trắng trên nền xanh đậm"], a: 0, explain: "Chữ và nền có màu gần giống nhau thì khó đọc.", emoji: "🎨" },
  { q: "Các trang chiếu trong cùng một bài nên như thế nào?", choices: ["Mỗi trang một kiểu chữ và màu khác hẳn", "Dùng phông chữ, màu sắc thống nhất", "Không cần có tiêu đề"], a: 1, explain: "Sự thống nhất làm bài trình chiếu gọn gàng và chuyên nghiệp.", emoji: "🧱" }
]);

  EXT.items("tin", 5, "scratch", [
    { q: "Khối lệnh “chờ 1 giây” có tác dụng gì?", choices: ["Xóa nhân vật sau 1 giây", "Tạm dừng 1 giây rồi mới chạy lệnh tiếp theo", "Di chuyển nhân vật 1 bước"], a: 1, explain: "Khối chờ làm chương trình dừng lại trong khoảng thời gian đã chọn.", emoji: "⏱️" },
    { q: "Nhân vật mặc định khi mở một dự án Scratch mới là con vật nào? (gõ 1 từ)", answer: "mèo", alts: ["meo", "con mèo", "chú mèo"], explain: "Nhân vật mặc định của Scratch là chú mèo.", emoji: "🐱" },
    { q: "Trên sân khấu Scratch, tọa độ x cho biết vị trí của nhân vật theo hướng nào?", choices: ["Hướng lên – xuống", "Hướng trái – phải", "Hướng xa – gần"], a: 1, explain: "x là vị trí theo chiều ngang, còn y là theo chiều dọc.", emoji: "↔️" },
    { q: "Khối “nếu chạm cạnh thì bật lại” giúp nhân vật làm gì?", choices: ["Biến mất khi chạm cạnh", "Quay đầu lại khi chạm cạnh sân khấu", "Đổi phông nền"], a: 1, explain: "Khối này làm nhân vật đổi hướng khi chạm cạnh sân khấu.", emoji: "🏓" },
    { q: "Khối “hỏi … và đợi” thuộc nhóm lệnh nào?", choices: ["Cảm biến", "Âm thanh", "Chuyển động"], a: 0, explain: "Khối hỏi và đợi nằm trong nhóm Cảm biến.", emoji: "❓" },
    { q: "Em muốn kiểm tra xem nhân vật có chạm vào vật cản hay không. Em dùng nhóm lệnh nào?", choices: ["Âm thanh", "Cảm biến", "Hiển thị"], a: 1, explain: "Các khối “chạm vào …” thuộc nhóm Cảm biến.", emoji: "🧱" },
    { q: "Mỗi nhân vật trong Scratch có thể có bộ khối lệnh riêng của mình, đúng hay sai?", choices: ["Đúng", "Sai"], a: 0, explain: "Mỗi nhân vật được lập trình riêng bằng các khối lệnh gắn cho nó.", emoji: "🎭" },
    { q: "Khối “di chuyển 10 bước” nằm trong nhóm lệnh nào? (gõ 2 từ)", answer: "chuyển động", alts: ["chuyen dong", "nhóm chuyển động"], explain: "Các khối di chuyển, quay thuộc nhóm Chuyển động." },
    { q: "Khối “đi tới x: 0 y: 0” làm nhân vật như thế nào?", choices: ["Đưa nhân vật về giữa sân khấu", "Đưa nhân vật ra khỏi sân khấu", "Xóa nhân vật"], a: 0, explain: "Điểm (0; 0) là tâm của sân khấu.", emoji: "🎯" },
    { q: "Khi muốn dừng chương trình đang chạy, em bấm nút nào?", choices: ["Nút cờ xanh", "Nút tròn đỏ (Dừng)", "Nút lưu tệp"], a: 1, explain: "Nút màu đỏ bên cạnh cờ xanh dùng để dừng chương trình.", emoji: "🛑" },
    { q: "Khối “lặp lại cho đến khi …” hoạt động thế nào?", choices: ["Lặp các lệnh bên trong đến khi điều kiện trở thành đúng", "Chỉ lặp đúng 1 lần", "Lặp khi điều kiện sai mãi mãi"], a: 0, explain: "Vòng lặp dừng lại khi điều kiện đã cho đúng.", emoji: "🔁" },
    { q: "Trò chơi bắt đầu với biến điểm = 0. Mỗi lần bắt được một ngôi sao, điểm tăng 1. Bắt được 6 ngôi sao thì điểm bằng bao nhiêu? (gõ số)", answer: "6", alts: ["6 điểm"], explain: "0 + 6 × 1 = 6 điểm.", emoji: "⭐" }
  ]);

  EXT.items("tin", 5, "thuat-toan", [
    { q: "Thuật toán tìm số lớn hơn trong hai số A và B có đầu ra là gì?", choices: ["Hai số A và B", "Số lớn hơn trong hai số", "Tên người viết thuật toán"], a: 1, explain: "Đầu ra là kết quả của thuật toán, ở đây là số lớn hơn.", emoji: "🏁" },
    { q: "Thứ tự hợp lí để rửa tay là gì?", choices: ["Lau khô → Xả nước → Xoa xà phòng → Làm ướt tay", "Làm ướt tay → Xoa xà phòng → Xả nước → Lau khô", "Xả nước → Lau khô → Làm ướt tay → Xoa xà phòng"], a: 1, explain: "Phải làm ướt tay, xoa xà phòng, xả sạch rồi mới lau khô.", emoji: "🧼" },
    { q: "Một vấn đề chỉ có duy nhất một thuật toán để giải, đúng hay sai?", choices: ["Đúng", "Sai"], a: 1, explain: "Một vấn đề thường có nhiều cách giải, tức là nhiều thuật toán khác nhau.", emoji: "🛤️" },
    { q: "Thuật toán: “Nếu điểm ≥ 5 thì kết quả là Đạt, nếu không thì là Chưa đạt”. Với điểm 5, kết quả là gì? (gõ: Đạt hoặc Chưa đạt)", answer: "Đạt", alts: ["đạt", "dat"], explain: "5 lớn hơn hoặc bằng 5 nên điều kiện đúng." },
    { q: "“Nếu trời nắng thì đi bơi, nếu không thì ở nhà đọc sách” là cấu trúc nào?", choices: ["Rẽ nhánh hai hướng", "Chỉ có tuần tự", "Lặp vô hạn"], a: 0, explain: "Tùy điều kiện mà chọn một trong hai việc để làm.", emoji: "🌤️" },
    { q: "“Lặp lại cho đến khi bàn sạch: lau thêm một lần” là cấu trúc nào?", choices: ["Rẽ nhánh", "Lặp", "Tuần tự đơn giản"], a: 1, explain: "Việc lau được làm đi làm lại cho đến khi đạt điều kiện.", emoji: "🧽" },
    { q: "Tìm quả bóng đỏ trong 5 quả bóng xếp thành hàng. Cách làm nào đúng?", choices: ["Nhìn lần lượt từng quả cho đến khi gặp quả đỏ", "Chọn đại một quả rồi dừng", "Đếm số quả rồi kết luận"], a: 0, explain: "Xem lần lượt từng quả đến khi thấy quả đỏ là một thuật toán tìm kiếm.", emoji: "🔴" },
    { q: "Lớp em tổ chức buổi liên hoan. Chia việc thành trang trí, chuẩn bị đồ ăn, dọn dẹp có lợi gì?", choices: ["Mỗi nhóm làm một phần nhỏ nên dễ hoàn thành hơn", "Làm việc rối hơn", "Không ai biết mình làm gì"], a: 0, explain: "Chia vấn đề lớn thành việc nhỏ giúp giải quyết dễ hơn.", emoji: "🎉" },
    { q: "Một thuật toán gồm đầu vào, xử lí và … (gõ 2 từ)", answer: "đầu ra", alts: ["dau ra", "kết quả", "ket qua"], explain: "Thuật toán nhận đầu vào, xử lí rồi cho đầu ra." },
    { q: "Thuật toán: lặp lại 6 lần việc “vỗ tay 2 cái”. Tổng cộng vỗ tay bao nhiêu cái? (gõ số)", answer: "12", alts: ["12 cái"], explain: "6 × 2 = 12 cái.", emoji: "👏" },
    { q: "Một thuật toán tốt cần có đặc điểm nào?", choices: ["Chạy mãi không kết thúc", "Sau một số bước hữu hạn thì kết thúc và cho kết quả", "Bỏ qua mọi bước khó"], a: 1, explain: "Thuật toán phải kết thúc sau hữu hạn bước.", emoji: "🏁" },
    { q: "Trong câu “Nếu trời tối thì bật đèn”, điều kiện là gì?", choices: ["Bật đèn", "Trời tối", "Cả hai ý"], a: 1, explain: "Điều kiện là phần đi sau chữ “nếu”; việc bật đèn là hành động.", emoji: "💡" }
  ]);

  EXT.items("tin", 5, "doc-chuong-trinh", [
    { q: "Chương trình: đặt a = 3; đặt b = a + 4; đặt a = b × 2. Giá trị của a là bao nhiêu?", choices: ["7", "14", "10"], a: 1, explain: "b = 3 + 4 = 7, rồi a = 7 × 2 = 14.", emoji: "🔮" },
    { q: "Chương trình: lặp lại 6 lần: di chuyển 10 bước, quay phải 60 độ. Nhân vật đi theo hình nào?", choices: ["Hình vuông", "Hình lục giác đều", "Đường thẳng"], a: 1, explain: "6 cạnh bằng nhau, mỗi lần quay 60 độ (6 × 60 = 360) nên được lục giác đều.", emoji: "⬡" },
    { q: "Nhân vật đang ở x = −30. Chương trình: lặp lại 3 lần: thay đổi x một lượng 15. Sau đó x bằng bao nhiêu?", choices: ["−75", "45", "15"], a: 2, explain: "Tăng 3 × 15 = 45 nên −30 + 45 = 15.", emoji: "📍" },
    { q: "Chương trình: đặt a = 2; đặt b = 5; nếu a > b thì nói “A”, nếu không thì nói “B”. Nhân vật nói gì?", choices: ["B", "A", "Không nói gì"], a: 0, explain: "2 không lớn hơn 5 nên thực hiện nhánh “nếu không”.", emoji: "💬" },
    { q: "Chương trình: đặt x = 20; lặp lại 4 lần: thay đổi x một lượng −3. Giá trị của x là bao nhiêu? (gõ số)", answer: "8", alts: ["8 "], explain: "Giảm 4 × 3 = 12 nên 20 − 12 = 8." },
    { q: "Chương trình: lặp lại 3 lần: nói “Hi” trong 1 giây; chờ 1 giây. Chương trình chạy trong bao nhiêu giây? (gõ số)", answer: "6", alts: ["6 giây"], explain: "Mỗi lần lặp mất 1 + 1 = 2 giây, 3 lần là 6 giây." },
    { q: "Chương trình: đặt c = 0; lặp lại 6 lần: thay đổi c một lượng 1, rồi nếu c = 4 thì nói “Dừng”. Nhân vật nói “Dừng” mấy lần?", choices: ["0 lần", "1 lần", "2 lần"], a: 1, explain: "c lần lượt bằng 1, 2, 3, 4, 5, 6 nên chỉ bằng 4 đúng một lần.", emoji: "🗣️" },
    { q: "Nhân vật ở x = 0, quay mặt sang phải. Chương trình: di chuyển 10 bước; chờ 1 giây; di chuyển 10 bước. Sau khi chạy xong, x bằng bao nhiêu?", choices: ["10", "20", "0"], a: 1, explain: "Hai lần đi thẳng, mỗi lần 10 bước nên đi được 20 bước.", emoji: "👣" },
    { q: "Với a = 6 và b = 6, điều kiện “a > b hoặc a = b” đúng hay sai?", choices: ["Sai", "Đúng"], a: 1, explain: "a > b sai nhưng a = b đúng, mà “hoặc” chỉ cần một vế đúng.", emoji: "✅" },
    { q: "Chương trình: đặt k = 1; lặp lại 5 lần: đặt k = k × 2. Giá trị của k là bao nhiêu? (gõ số)", answer: "32", alts: ["32 "], explain: "1 → 2 → 4 → 8 → 16 → 32." },
    { q: "Nhân vật ở (0; 0), quay mặt sang phải. Chương trình: di chuyển 30 bước; quay phải 90 độ; di chuyển 30 bước. Cuối cùng nhân vật nằm ở đâu so với vị trí xuất phát?", choices: ["Phía trên bên phải", "Phía dưới bên trái", "Phía dưới bên phải"], a: 2, explain: "Đi sang phải 30 bước, quay phải 90 độ thì quay mặt xuống dưới rồi đi tiếp 30 bước.", emoji: "🧭" },
    { q: "Chương trình: đặt p = 2; đặt q = 3; đặt p = p + q; đặt q = p − q. Giá trị của q là bao nhiêu?", choices: ["3", "2", "5"], a: 1, explain: "p = 2 + 3 = 5, rồi q = 5 − 3 = 2.", emoji: "🔄" }
  ]);

  EXT.items("tin", 5, "tim-loi-thuat-toan", [
    { q: "Thuật toán đánh răng: (1) súc miệng; (2) bóp kem lên bàn chải; (3) chải răng. Lỗi nằm ở đâu?", choices: ["Súc miệng phải làm sau khi chải răng", "Không cần bóp kem", "Không có lỗi"], a: 0, explain: "Phải chải răng trước rồi mới súc miệng.", emoji: "🪥" },
    { q: "Em muốn vẽ tam giác đều: lặp lại 3 lần, di chuyển 50 bước, quay phải 90 độ. Cần sửa lỗi nào?", choices: ["Đổi thành lặp lại 5 lần", "Đổi góc quay thành 120 độ", "Đổi thành di chuyển 90 bước"], a: 1, explain: "Tam giác đều cần mỗi lần quay 120 độ (3 × 120 = 360).", emoji: "🔺" },
    { q: "Trò chơi bắt sao: mỗi lần bắt được sao, chương trình “thay đổi điểm một lượng −1”. Lỗi là gì?", choices: ["Điểm phải tăng, tức là thay đổi một lượng 1", "Phải đổi tên biến thành sao", "Không có lỗi"], a: 0, explain: "Bắt được sao phải được cộng điểm chứ không bị trừ điểm.", emoji: "⭐" },
    { q: "Em vẽ sơ đồ khối cho thuật toán nhưng các bước nối tiếp nhau mãi, không có khối nào chỉ điểm kết thúc. Thiếu gì?", choices: ["Thiếu khối kết thúc để thuật toán dừng lại", "Thiếu một nhân vật", "Thiếu tên tệp"], a: 0, explain: "Sơ đồ khối cần có điểm bắt đầu và điểm kết thúc rõ ràng.", emoji: "🏁" },
    { q: "Chương trình chạy xong mà không báo lỗi thì chắc chắn đúng, đúng hay sai?", choices: ["Đúng", "Sai"], a: 1, explain: "Chương trình vẫn có thể cho kết quả sai nên cần chạy thử với nhiều trường hợp.", emoji: "🧪" },
    { q: "Bạn Nam tính chu vi hình chữ nhật dài a, rộng b bằng cách “a + b”. Cách tính đúng là gì?", choices: ["(a + b) × 2", "a × b", "a + b + 2"], a: 0, explain: "Chu vi hình chữ nhật bằng tổng chiều dài và chiều rộng nhân 2.", emoji: "📐" },
    { q: "Thuật toán tìm số nhỏ hơn giữa A và B ghi: nếu A < B thì kết quả là B. Lỗi là gì?", choices: ["Không có lỗi", "Nếu A < B thì kết quả phải là A", "Phải lấy A cộng B"], a: 1, explain: "Nếu A nhỏ hơn B thì số nhỏ hơn chính là A.", emoji: "⚖️" },
    { q: "Chương trình: đặt n = 5; lặp lại cho đến khi n = 0: thay đổi n một lượng −2. Chuyện gì xảy ra?", choices: ["Dừng sau 3 lần lặp", "Dừng sau 5 lần lặp", "Vòng lặp không bao giờ dừng"], a: 2, explain: "n lần lượt là 3, 1, −1, −3, … nên không bao giờ bằng 0.", emoji: "😵" },
    { q: "Em muốn vẽ lục giác đều: lặp lại 6 lần, di chuyển 40 bước, quay phải 90 độ. Cần sửa góc quay thành bao nhiêu độ? (gõ số)", answer: "60", alts: ["60 độ"], explain: "360 ÷ 6 = 60 độ.", emoji: "⬡" },
    { q: "Lỗi khiến vòng lặp chạy mãi không dừng gọi là lặp gì? (gõ 1 từ: ...hạn)", answer: "vô hạn", alts: ["vo han", "lặp vô hạn"], explain: "Vòng lặp không bao giờ kết thúc gọi là lặp vô hạn." },
    { q: "Bạn Nam tính chu vi hình vuông cạnh 5 cm bằng 5 + 4 = 9 cm. Kết quả đúng là bao nhiêu cm? (gõ số)", answer: "20", alts: ["20 cm"], explain: "Chu vi bằng cạnh nhân 4: 5 × 4 = 20 cm." },
    { q: "Em muốn nhân vật nói “Cố lên” mỗi lần vẫy tay (trong vòng lặp), nhưng lại đặt khối nói ngoài vòng lặp. Điều gì xảy ra?", choices: ["Nhân vật chỉ nói đúng một lần", "Nhân vật nói liên tục sau mỗi lần vẫy", "Chương trình tự sửa lỗi"], a: 0, explain: "Khối lệnh ngoài vòng lặp chỉ được chạy một lần.", emoji: "👋" }
  ]);

  EXT.items("tin", 5, "tinh-huong-an-toan", [
    { q: "Em nhận tin nhắn từ tài khoản của một bạn: “Cho mình mượn tiền gấp, chuyển vào số này nhé”. Em nên làm gì?", choices: ["Chuyển ngay vì bạn đang cần", "Gọi điện cho bạn hoặc hỏi người lớn để xác nhận trước", "Gửi số tài khoản của bố mẹ cho bạn"], a: 1, explain: "Tài khoản có thể đã bị kẻ gian chiếm quyền, cần xác minh bằng cách khác.", emoji: "💸" },
    { q: "Một người lạ trên mạng tự nhận bằng tuổi em, hỏi em học trường nào, lớp nào. Em nên làm gì?", choices: ["Trả lời đầy đủ vì cùng tuổi", "Không cung cấp thông tin và nói với người lớn", "Gửi luôn ảnh em mặc đồng phục"], a: 1, explain: "Tên trường, lớp là thông tin cá nhân, kẻ xấu có thể lợi dụng.", emoji: "🏫" },
    { q: "Đang dùng máy tính thì cửa sổ hiện lên: “Máy bạn nhiễm vi rút, bấm vào đây để dọn dẹp!”. Em nên làm gì?", choices: ["Bấm ngay vào cửa sổ đó", "Đóng cửa sổ và báo cho người lớn", "Nhập mật khẩu vào cửa sổ"], a: 1, explain: "Thông báo giả như vậy thường dẫn đến phần mềm độc hại.", emoji: "🪤" },
    { q: "Khi thấy tin gây sốc chưa rõ nguồn, em cần làm gì trước khi chia sẻ? (gõ 1 từ)", answer: "kiểm chứng", alts: ["kiem chung", "kiểm tra", "kiem tra"], explain: "Kiểm chứng giúp tránh lan truyền tin giả." },
    { q: "Một nhóm trò chuyện lập ra để nói xấu một bạn trong lớp và mời em tham gia. Em nên làm gì?", choices: ["Tham gia cho vui", "Không tham gia, khuyên các bạn dừng lại và báo thầy cô", "Nói xấu lại bạn khác"], a: 1, explain: "Nói xấu người khác là bắt nạt trên mạng, em cần ngăn cản và báo người lớn.", emoji: "🚫" },
    { q: "Em nên đăng ảnh kèm vị trí nhà hay trường em đang ở theo thời gian thực lên mạng công khai không?", choices: ["Có, để mọi người biết", "Không, vì kẻ xấu có thể biết em ở đâu", "Có, nếu ảnh đẹp"], a: 1, explain: "Vị trí cụ thể giúp kẻ xấu theo dõi và gây nguy hiểm.", emoji: "📍" },
    { q: "Tệp tải về từ nguồn lạ nên được kiểm tra bằng phần mềm nào? (gõ 3 từ)", answer: "diệt vi rút", alts: ["diet vi rut", "diệt virus", "antivirus", "phần mềm diệt vi rút"], explain: "Phần mềm diệt vi rút giúp phát hiện mã độc trong tệp." },
    { q: "Chụp màn hình tin nhắn bắt nạt để làm bằng chứng nhờ người lớn giúp là việc nên làm, đúng hay sai?", choices: ["Sai", "Đúng"], a: 1, explain: "Bằng chứng giúp người lớn xử lí vấn đề nhanh và đúng.", emoji: "📸" },
    { q: "Trong trò chơi trực tuyến có nút mua vật phẩm bằng thẻ ngân hàng của bố mẹ. Em nên làm gì?", choices: ["Tự mua khi bố mẹ không biết", "Hỏi ý kiến bố mẹ, không tự ý thanh toán", "Nhờ người lạ mua hộ"], a: 1, explain: "Việc thanh toán cần có sự đồng ý của người lớn.", emoji: "💳" },
    { q: "Tên đăng nhập cùng với … là hai thông tin để vào một tài khoản. Em cần giữ kín thông tin còn lại là gì? (gõ 2 từ)", answer: "mật khẩu", alts: ["mat khau"], explain: "Mật khẩu là bí mật, không được chia sẻ cho người khác." },
    { q: "Em thấy một bài đăng kích động bạo lực trên mạng. Em nên làm gì?", choices: ["Chia sẻ để mọi người cùng biết", "Không bình luận, báo cáo bài đăng và báo người lớn", "Đăng bài trả đũa"], a: 1, explain: "Không lan truyền nội dung xấu mà cần báo cáo và báo người lớn.", emoji: "🚨" },
    { q: "Một ứng dụng xin quyền dùng camera và danh bạ trong khi em không cần các quyền đó. Em nên làm gì?", choices: ["Cho phép tất cả cho nhanh", "Không cho phép và hỏi ý kiến người lớn", "Cho phép rồi gửi mật khẩu cho ứng dụng"], a: 1, explain: "Chỉ cấp quyền cần thiết để bảo vệ thông tin cá nhân.", emoji: "📲" }
  ]);
