/* Tin học lớp 4 – bổ sung câu hỏi (phần 1: phần cứng/phần mềm, tệp và thư mục, mạng và Internet, tìm kiếm thông tin) */
EXT.items("tin", 4, "phan-cung-phan-mem", [
  { q: "Đúng hay sai: Phần mềm là các bộ phận em có thể sờ thấy được như bàn phím và chuột.", choices: ["Đúng", "Sai"], a: 1, explain: "Bàn phím và chuột là phần cứng; phần mềm là các chương trình máy tính.", emoji: "❓" },
  { q: "Thiết bị nào sau đây KHÔNG phải là thiết bị ra?", choices: ["Máy chiếu", "Màn hình", "Chuột"], a: 2, explain: "Chuột đưa thao tác của em vào máy tính nên là thiết bị vào.", emoji: "🖱️" },
  { q: "Webcam thu hình ảnh của em đưa vào máy tính. Webcam là…", choices: ["Thiết bị vào", "Thiết bị ra", "Phần mềm"], a: 0, explain: "Webcam đưa hình ảnh vào máy tính nên là thiết bị vào.", emoji: "📷" },
  { q: "Máy chiếu phát hình ảnh từ máy tính lên màn chiếu. Máy chiếu là…", choices: ["Thiết bị vào", "Phần mềm", "Thiết bị ra"], a: 2, explain: "Máy chiếu đưa kết quả từ máy tính ra ngoài nên là thiết bị ra.", emoji: "📽️" },
  { q: "Trong các mục sau, mục nào là phần mềm?", choices: ["Máy in", "Microsoft Word", "Loa"], a: 1, explain: "Microsoft Word là chương trình soạn thảo văn bản nên là phần mềm.", emoji: "📝" },
  { q: "Chương trình quản lí máy tính và giúp các phần mềm khác chạy được gọi là gì? (gõ 3 từ)", answer: "hệ điều hành", alts: ["he dieu hanh", "Hệ điều hành"], explain: "Hệ điều hành là phần mềm quản lí máy tính, ví dụ Windows.", emoji: "🪟" },
  { q: "Thiết bị đưa kết quả từ máy tính ra giấy tên là gì? (gõ 2 từ)", answer: "máy in", alts: ["may in", "Máy in"], explain: "Máy in in văn bản, hình ảnh từ máy tính ra giấy.", emoji: "🖨️" },
  { q: "Ổ cứng của máy tính dùng để làm gì?", choices: ["Lưu trữ lâu dài các tệp và phần mềm", "Hiển thị hình ảnh", "Phát âm thanh"], a: 0, explain: "Ổ cứng là thiết bị lưu trữ dữ liệu và phần mềm trong máy tính.", emoji: "💽" },
  { q: "Để nghe nhạc trên máy tính, em cần có…", choices: ["Chỉ máy in", "Chỉ bàn phím", "Loa hoặc tai nghe cùng phần mềm phát nhạc"], a: 2, explain: "Cần phần cứng phát âm thanh và phần mềm để phát nhạc.", emoji: "🎧" },
  { q: "Thiết bị nào vừa hiển thị hình ảnh vừa nhận thao tác chạm của em?", choices: ["Loa", "Màn hình cảm ứng", "Máy in"], a: 1, explain: "Màn hình cảm ứng hiển thị thông tin và nhận thao tác chạm của em.", emoji: "📱" },
  { q: "Đúng hay sai: Điện thoại thông minh có cả phần cứng và phần mềm.", choices: ["Đúng", "Sai"], a: 0, explain: "Máy cần cả thiết bị thật (phần cứng) và các ứng dụng, hệ điều hành (phần mềm) để hoạt động.", emoji: "📱" },
  { q: "Tên viết tắt của bộ xử lí trung tâm là gì? (gõ 3 chữ cái)", answer: "CPU", alts: ["cpu", "Cpu"], explain: "CPU là bộ xử lí trung tâm của máy tính.", emoji: "🧠" }
]);

EXT.items("tin", 4, "tep-thu-muc", [
  { q: "Tệp có đuôi .mp4 thường là loại tệp nào?", choices: ["Hình ảnh", "Video (phim)", "Văn bản"], a: 1, explain: "Đuôi .mp4 là định dạng của tệp video.", emoji: "🎬" },
  { q: "Trong đường dẫn D:\\HocTap\\Toan\\bai1.docx có bao nhiêu thư mục? (gõ một số)", answer: "2", alts: ["hai", "2 thư mục"], explain: "HocTap và Toan là thư mục; D: là ổ đĩa, bai1.docx là tệp.", emoji: "🔢" },
  { q: "Trong đường dẫn D:\\HocTap\\Toan\\bai1.docx, thư mục Toan nằm trực tiếp trong…", choices: ["bai1.docx", "D:", "HocTap"], a: 2, explain: "Thư mục đứng ngay trước Toan trong đường dẫn là HocTap.", emoji: "📂" },
  { q: "Đúng hay sai: Tệp trong Thùng rác vẫn có thể khôi phục lại nếu chưa bị xoá hẳn.", choices: ["Đúng", "Sai"], a: 0, explain: "Em dùng lệnh Khôi phục (Restore) để đưa tệp từ Thùng rác về chỗ cũ.", emoji: "♻️" },
  { q: "Sau khi sao chép tệp, để đặt bản sao vào thư mục mới em dùng lệnh…", choices: ["Xoá (Delete)", "Cắt (Cut)", "Dán (Paste)"], a: 2, explain: "Lệnh Dán đặt nội dung đã sao chép vào nơi em chọn.", emoji: "📋" },
  { q: "Để di chuyển tệp sang thư mục khác bằng lệnh, em dùng cặp lệnh nào?", choices: ["Sao chép rồi Dán", "Cắt rồi Dán", "Đổi tên rồi Xoá"], a: 1, explain: "Cắt rồi Dán chuyển tệp sang nơi mới, nơi cũ không còn tệp đó.", emoji: "✂️" },
  { q: "Tên nào hợp lí nhất để đặt cho thư mục chứa ảnh đi du lịch?", choices: ["a", "Anh-du-lich", "???"], a: 1, explain: "Tên gợi nhớ nội dung giúp dễ tìm; kí tự ? không được dùng trong tên.", emoji: "🏷️" },
  { q: "Tệp bai1.docx có phần đuôi là gì? (gõ phần đuôi)", answer: "docx", alts: [".docx", "DOCX"], explain: "Phần sau dấu chấm cuối cùng của tên tệp là đuôi tệp.", emoji: "📄" },
  { q: "Đúng hay sai: Hai tệp có thể cùng tên meo.jpg nếu chúng nằm ở hai thư mục khác nhau.", choices: ["Sai", "Đúng"], a: 1, explain: "Tên tệp chỉ cần khác nhau trong cùng một thư mục.", emoji: "🐱" },
  { q: "Để tạo thư mục mới, em bấm chuột phải ở chỗ trống rồi chọn…", choices: ["Mới (New) > Thư mục (Folder)", "Xoá (Delete)", "Đổi tên (Rename)"], a: 0, explain: "Lệnh New > Folder tạo ra một thư mục mới.", emoji: "📁" },
  { q: "Nhóm nào gồm toàn tên tệp?", choices: ["D:, E:, C:", "Lop4, Anh, Nhac", "bai1.docx, meo.jpg, nhac.mp3"], a: 2, explain: "Tên tệp có phần đuôi như .docx, .jpg, .mp3.", emoji: "🗂️" },
  { q: "Thư mục chứa các thư mục con gọi là thư mục gì? (gõ 3 từ)", answer: "thư mục cha", alts: ["thu muc cha", "Thư mục cha"], explain: "Thư mục chứa thư mục con được gọi là thư mục cha.", emoji: "🌳" }
]);

EXT.items("tin", 4, "mang-internet", [
  { q: "Thiết bị nào sau đây có thể kết nối với Internet?", choices: ["Bút chì", "Điện thoại thông minh", "Quyển vở"], a: 1, explain: "Điện thoại thông minh có thể kết nối mạng để truy cập Internet.", emoji: "📱" },
  { q: "Phần mềm Google Chrome thuộc loại phần mềm nào? (gõ 2 từ)", answer: "trình duyệt", alts: ["trình duyệt web", "trinh duyet", "Trình duyệt"], explain: "Chrome là trình duyệt web giúp em xem các trang web.", emoji: "🧭" },
  { q: "Ưu điểm của kết nối Wi-Fi là gì?", choices: ["Không cần máy tính", "Không cần điện", "Dùng linh hoạt vì không cần dây cáp"], a: 2, explain: "Wi-Fi là kết nối không dây nên có thể dùng thiết bị ở nhiều vị trí.", emoji: "📶" },
  { q: "Đúng hay sai: Internet chỉ có ở trong một trường học.", choices: ["Đúng", "Sai"], a: 1, explain: "Internet là mạng toàn cầu kết nối rất nhiều máy tính trên thế giới.", emoji: "🌍" },
  { q: "Máy tính ở phòng Tin học được nối với nhau để dùng chung máy in. Đó là…", choices: ["Thư mục", "Phần mềm", "Mạng máy tính"], a: 2, explain: "Các máy tính kết nối để chia sẻ thiết bị và thông tin tạo thành mạng máy tính.", emoji: "🔗" },
  { q: "Tên viết tắt của thư điện tử trong tiếng Anh là gì? (gõ 1 từ)", answer: "email", alts: ["e-mail", "Email", "thư điện tử"], explain: "Email là thư điện tử gửi và nhận qua Internet.", emoji: "✉️" },
  { q: "Dấu hiệu nào giúp nhận ra một siêu liên kết trên trang web?", choices: ["Luôn có màu đỏ", "Khi đưa chuột lên, con trỏ chuột đổi thành hình bàn tay", "Luôn là ảnh động"], a: 1, explain: "Con trỏ chuột đổi thành hình bàn tay khi đặt lên liên kết.", emoji: "👆" },
  { q: "Người nhận một thư điện tử được xác định bằng…", choices: ["Địa chỉ thư điện tử", "Màu chữ", "Cỡ chữ"], a: 0, explain: "Em nhập địa chỉ thư điện tử của người nhận để gửi thư đến đúng người.", emoji: "📮" },
  { q: "Địa chỉ thư điện tử có kí hiệu đặc biệt nào ở giữa? (gõ 1 kí hiệu)", answer: "@", alts: ["a còng", "@ "], explain: "Địa chỉ thư điện tử có dạng tên@tênmiền, ví dụ hocsinh@example.com.", emoji: "📧" },
  { q: "Việc nào sau đây KHÔNG cần Internet?", choices: ["Gửi thư điện tử", "Xem video trực tuyến", "Gõ văn bản bằng phần mềm soạn thảo cài sẵn trong máy"], a: 2, explain: "Phần mềm soạn thảo cài sẵn trong máy vẫn dùng được khi không có mạng.", emoji: "📴" },
  { q: "Đúng hay sai: Mọi thông tin trên Internet đều chính xác.", choices: ["Sai", "Đúng"], a: 0, explain: "Trên Internet có cả thông tin sai, nên cần kiểm tra nguồn tin.", emoji: "🧐" },
  { q: "“Tải xuống” một tệp từ Internet nghĩa là gì?", choices: ["Xoá tệp trên mạng", "Đưa tệp từ Internet về máy của em", "Gửi tệp từ máy em lên mạng"], a: 1, explain: "Tải xuống là lấy dữ liệu từ Internet về máy tính của em.", emoji: "⬇️" }
]);

EXT.items("tin", 4, "tim-kiem-thong-tin", [
  { q: "Em muốn biết thủ đô của Nhật Bản. Từ khoá nào phù hợp nhất?", choices: ["Nhật", "đô", "thủ đô Nhật Bản"], a: 2, explain: "Từ khoá đầy đủ ý, ngắn gọn cho kết quả sát với điều cần tìm.", emoji: "🗾" },
  { q: "Công cụ tìm kiếm phổ biến có tên bắt đầu bằng chữ G là gì? (gõ 1 từ)", answer: "Google", alts: ["google", "GOOGLE"], explain: "Google là một công cụ tìm kiếm thông tin trên Internet.", emoji: "🔍" },
  { q: "Nguồn nào đáng tin cậy hơn khi tìm thông tin cho bài học?", choices: ["Lời đồn trong nhóm trò chuyện", "Sách giáo khoa điện tử hoặc trang giáo dục chính thống", "Bình luận ẩn danh"], a: 1, explain: "Nguồn chính thống, có tên đơn vị rõ ràng thường đáng tin cậy hơn.", emoji: "📚" },
  { q: "Đúng hay sai: Kết quả đứng đầu trong danh sách tìm kiếm luôn luôn đúng.", choices: ["Sai", "Đúng"], a: 0, explain: "Thứ tự kết quả không bảo đảm thông tin đúng, em cần kiểm tra nguồn.", emoji: "⚖️" },
  { q: "Vì sao không nên chép nguyên văn bài trên mạng rồi nói là của mình?", choices: ["Vì máy tính sẽ hỏng", "Vì mạng sẽ chậm", "Vì như vậy là thiếu trung thực, không tôn trọng tác giả"], a: 2, explain: "Cần trung thực: tóm tắt bằng lời của mình và ghi rõ nguồn.", emoji: "✍️" },
  { q: "Khi có quá nhiều kết quả không sát ý, em nên thêm hay bớt từ khoá? (gõ 1 từ)", answer: "thêm", alts: ["them", "Thêm", "thêm từ khoá"], explain: "Thêm từ khoá cụ thể giúp thu hẹp và tìm đúng thông tin hơn.", emoji: "➕" },
  { q: "Em đọc một tin có nhiều dấu chấm than, không ghi nguồn. Em nên…", choices: ["Chia sẻ ngay cho mọi người", "Thận trọng và kiểm tra lại ở nguồn đáng tin cậy", "Tin hoàn toàn"], a: 1, explain: "Tin không rõ nguồn cần được kiểm chứng trước khi tin hay chia sẻ.", emoji: "❗" },
  { q: "Em muốn biết cân nặng của cá voi xanh. Cách gõ nào cho kết quả sát nhất?", choices: ["cá", "cá voi xanh nặng bao nhiêu", "xanh nặng"], a: 1, explain: "Từ khoá nêu rõ đối tượng và điều cần biết giúp tìm đúng hơn.", emoji: "🐋" },
  { q: "Em tìm thấy cùng một thông tin ở ba trang báo chính thống. Điều đó cho thấy…", choices: ["Thông tin chắc chắn sai", "Em không nên đọc", "Thông tin có độ tin cậy cao hơn"], a: 2, explain: "Nhiều nguồn tin cậy cùng đưa một thông tin thì độ tin cậy cao hơn.", emoji: "📰" },
  { q: "Em dùng một bức ảnh tìm trên mạng cho bài trình chiếu. Em nên…", choices: ["Ghi rõ nguồn của ảnh", "Xoá tên tác giả", "Nói là ảnh do em chụp"], a: 0, explain: "Ghi nguồn thể hiện sự tôn trọng tác giả và trung thực.", emoji: "🏷️" },
  { q: "Mục nào trên công cụ tìm kiếm cho em xem phim, clip? (gõ 1 từ)", answer: "video", alts: ["Video", "clip"], explain: "Mục Video chỉ hiển thị kết quả là các video.", emoji: "🎞️" },
  { q: "Đúng hay sai: Khi khó phân biệt thông tin đúng hay sai, em có thể nhờ thầy cô hoặc bố mẹ giúp.", choices: ["Đúng", "Sai"], a: 0, explain: "Hỏi người lớn đáng tin cậy là cách tốt để kiểm tra thông tin.", emoji: "🧑‍🏫" }
]);
