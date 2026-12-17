/* Tin học lớp 3 – câu hỏi bổ sung đợt 2 (Kết nối tri thức với cuộc sống) */

EXT.items("tin", 3, "thu-muc-tep", [
  { q: "Đúng hay sai: Một thư mục có thể chứa thư mục con bên trong.", choices: ["Sai", "Đúng"], a: 1, explain: "Thư mục có thể chứa tệp và cả các thư mục con.", emoji: "📁" },
  { q: "Tệp «bai-ve.png» có phần mở rộng là gì? (gõ 1 từ)", answer: "png", alts: [".png", "PNG"], explain: "Phần mở rộng là phần đứng sau dấu chấm trong tên tệp." },
  { q: "Em có nhiều ảnh chụp chuyến đi biển. Cách sắp xếp nào gọn gàng nhất?", choices: ["Để tất cả lẫn với các tệp khác", "Tạo thư mục «Đi biển» rồi cất ảnh vào đó", "Xoá hết ảnh"], a: 1, explain: "Cất các tệp cùng chủ đề vào một thư mục giúp dễ tìm.", emoji: "🏖️" },
  { q: "Em nháy phải vào một tệp và chọn lệnh Rename. Lệnh này dùng để làm gì?", choices: ["Xoá tệp", "Đổi tên tệp", "In tệp"], a: 1, explain: "Rename có nghĩa là đổi tên." },
  { q: "Em dán (Paste) tệp vào thư mục mới nhưng chưa sao chép hay cắt tệp nào trước đó. Điều gì xảy ra?", choices: ["Không có tệp nào được dán vào", "Máy tự tạo ra tệp mới có nội dung đẹp", "Tất cả tệp trong máy bị xoá"], a: 0, explain: "Phải Copy hoặc Cut trước thì lệnh Paste mới có tệp để dán." },
  { q: "Tệp nào dưới đây có thể là tệp âm thanh?", choices: ["bai-hat.mp3", "tranh.jpg", "van.docx"], a: 0, explain: "Đuôi .mp3 thường là tệp âm thanh; .jpg là ảnh; .docx là văn bản." },
  { q: "Khi em xoá một thư mục, những tệp bên trong thư mục đó sẽ thế nào?", choices: ["Vẫn còn nguyên ở màn hình nền", "Bị xoá cùng với thư mục", "Tự đổi tên"], a: 1, explain: "Xoá thư mục là xoá cả những gì nằm trong đó, nên cần cẩn thận." },
  { q: "Nơi chứa các tệp và thư mục đã bị xoá tạm thời trong máy tính gọi là gì? (gõ 2 từ)", answer: "thùng rác", alts: ["thung rac", "recycle bin"], explain: "Thùng rác giữ tạm các tệp đã xoá để có thể khôi phục.", emoji: "🗑️" },
  { q: "Đúng hay sai: Hai tệp ở hai thư mục khác nhau có thể có cùng tên.", choices: ["Đúng", "Sai"], a: 0, explain: "Tên tệp chỉ không được trùng khi ở cùng một thư mục." },
  { q: "Em muốn bản sao của bài văn ở cả thư mục «Học tập» và thư mục «Nộp cô». Em nên dùng lệnh nào?", choices: ["Copy rồi Paste", "Delete", "Rename"], a: 0, explain: "Copy rồi Paste tạo thêm một bản sao ở nơi khác, tệp gốc vẫn còn." },
  { q: "Em cần tìm bài vẽ «Ngôi nhà» đã lưu. Tên tệp nào giúp em tìm dễ nhất?", choices: ["tep1", "Ngoi nha", "xyz"], a: 1, explain: "Tên tệp nên gợi nhớ nội dung bên trong." },
  { q: "Trong máy có thư mục «Môn học», bên trong có thư mục «Toán» và «Tiếng Việt». Thư mục «Toán» là thư mục gì của «Môn học»? (gõ 1–2 từ)", answer: "thư mục con", alts: ["thu muc con", "con"], explain: "Thư mục nằm bên trong một thư mục khác gọi là thư mục con." }
]);

  EXT.items("tin", 3, "phan-mem-don-gian", [
    { q: "Em muốn vẽ một đường thẳng trong phần mềm vẽ. Em nên chọn công cụ nào?", choices: ["Tẩy", "Đường thẳng (Line)", "Đổ màu"], a: 1, explain: "Công cụ Line dùng để vẽ đường thẳng.", emoji: "📏" },
    { q: "Nút nào trong Word làm chữ được gạch chân?", choices: ["B", "I", "U"], a: 2, explain: "Nút U (Underline) dùng để gạch chân chữ." },
    { q: "Đúng hay sai: Em có thể dùng phần mềm soạn thảo văn bản để viết một bài văn.", choices: ["Sai", "Đúng"], a: 1, explain: "Phần mềm soạn thảo văn bản giúp em gõ và trình bày bài viết.", emoji: "📝" },
    { q: "Tên hai phần mềm nào dưới đây là trình duyệt web?", choices: ["Paint và Word", "Chrome và Edge", "Micro và Loa"], a: 1, explain: "Chrome và Edge là các trình duyệt web giúp xem trang web." },
    { q: "Muốn thay đổi kích thước chữ trong Word, em cần chọn đoạn chữ rồi chọn ô nào trên thanh công cụ? (gõ 2 từ)", answer: "cỡ chữ", alts: ["co chu", "kích thước chữ", "size"], explain: "Ô cỡ chữ cho phép chọn chữ to hay nhỏ." },
    { q: "Em dùng phần mềm vẽ để tô màu bức tranh ngôi nhà. Cách làm nào đúng?", choices: ["Chọn màu rồi dùng công cụ tô màu vào vùng cần tô", "Chỉ cần gõ tên màu bằng bàn phím", "Phải in tranh ra giấy trước"], a: 0, explain: "Chọn màu trong hộp màu rồi tô vào vùng em muốn.", emoji: "🏠" },
    { q: "Trong Paint, công cụ nào giúp em vẽ nét tự do như cầm bút chì?", choices: ["Bút chì (Pencil)", "Hình chữ nhật", "Thùng sơn"], a: 0, explain: "Bút chì cho phép vẽ các nét tự do theo cách di chuyển chuột.", emoji: "✏️" },
    { q: "Em muốn tìm hình ảnh về con voi trên mạng. Em nên làm gì?", choices: ["Mở phần mềm vẽ rồi gõ chữ voi", "Mở trình duyệt web và gõ từ khoá “con voi” vào ô tìm kiếm", "Mở thùng rác để tìm"], a: 1, explain: "Trình duyệt web có ô tìm kiếm giúp em tìm thông tin, hình ảnh." },
    { q: "Em gõ sai một chữ trong Word. Phím nào giúp xoá chữ nằm ngay trước con trỏ?", choices: ["Backspace", "Caps Lock", "Tab"], a: 0, explain: "Phím Backspace xoá kí tự ở bên trái con trỏ." },
    { q: "Lệnh nào dùng để lưu bài vẽ thành tệp có tên do em đặt? (gõ 1 từ tiếng Anh)", answer: "Save", alts: ["save", "lưu", "save as"], explain: "Save (Lưu) giúp giữ bài làm thành một tệp.", emoji: "💾" },
    { q: "Đúng hay sai: Em có thể dùng Word để vẽ bức tranh bằng công cụ tẩy và bút chì như Paint.", choices: ["Đúng", "Sai"], a: 1, explain: "Phần mềm vẽ như Paint mới có các công cụ này; Word chủ yếu để soạn văn bản." },
    { q: "Phần mềm nào phù hợp nhất để em luyện tập gõ bàn phím?", choices: ["Phần mềm luyện gõ phím", "Phần mềm tô màu", "Trình duyệt chặn quảng cáo"], a: 0, explain: "Phần mềm luyện gõ phím giúp em gõ nhanh và đúng hơn." }
  ]);

  EXT.items("tin", 3, "an-toan-lanh-manh", [
    { q: "Đúng hay sai: Em nên nói mật khẩu cho bạn thân để bạn đăng nhập hộ.", choices: ["Đúng", "Sai"], a: 1, explain: "Mật khẩu là bí mật, không nên cho bạn bè biết.", emoji: "🔐" },
    { q: "Quy tắc 20-20-20 giúp mắt nghỉ ngơi: cứ 20 phút nhìn màn hình thì nhìn ra xa trong bao nhiêu giây?", choices: ["2 giây", "20 giây", "200 giây"], a: 1, explain: "Cứ 20 phút nhìn màn hình, em nhìn xa khoảng 20 giây để mắt thư giãn." },
    { q: "Màn hình máy tính nên đặt ở vị trí nào so với mắt em?", choices: ["Ngang tầm mắt hoặc thấp hơn một chút", "Cao hơn đầu rất nhiều", "Sát mặt"], a: 0, explain: "Đặt màn hình vừa tầm giúp cổ và mắt đỡ mỏi." },
    { q: "Khi ngồi máy tính, hai bàn chân của em nên đặt ở đâu?", choices: ["Gác lên bàn", "Đặt thoải mái trên sàn", "Co lên ghế"], a: 1, explain: "Chân đặt trên sàn giúp em ngồi vững và thoải mái." },
    { q: "Mật khẩu nào dưới đây KHÔNG nên dùng vì quá dễ đoán?", choices: ["Pq7#kL2v", "12345", "bT9!zR4m"], a: 1, explain: "Dãy số đơn giản như 12345 rất dễ bị đoán ra." },
    { q: "Em đang chơi máy tính thì thấy mỏi mắt và đau đầu. Em nên làm gì? (gõ 1 từ)", answer: "nghỉ", alts: ["nghi", "nghỉ ngơi", "nghi ngoi"], explain: "Khi mỏi mắt, em cần dừng lại nghỉ ngơi.", emoji: "😴" },
    { q: "Em không nên ăn uống gần máy tính vì…", choices: ["Thức ăn, nước có thể làm hỏng máy", "Máy tính sẽ sợ", "Màn hình sẽ đổi màu"], a: 0, explain: "Nước hoặc vụn thức ăn có thể làm hỏng bàn phím và máy." },
    { q: "Đúng hay sai: Em nên nhìn màn hình thật lâu mà không cần nghỉ giải lao.", choices: ["Sai", "Đúng"], a: 0, explain: "Nhìn màn hình lâu làm mắt mỏi, cần nghỉ giải lao.", emoji: "👀" },
    { q: "Mật khẩu tốt nên có độ dài như thế nào?", choices: ["Ngắn một hai kí tự", "Đủ dài và gồm chữ, số, kí tự", "Chỉ là tên của em"], a: 1, explain: "Mật khẩu đủ dài, trộn nhiều loại kí tự sẽ khó đoán hơn." },
    { q: "Em nên làm gì khi thấy bạn bị người lạ làm phiền trên mạng?", choices: ["Báo cho thầy cô hoặc người lớn", "Làm ngơ như không biết", "Cùng trêu bạn"], a: 0, explain: "Người lớn sẽ giúp bảo vệ bạn và em." },
    { q: "Trước khi rời khỏi máy tính dùng chung, việc nào em nên làm để bảo vệ thông tin của mình? (gõ 1–2 từ)", answer: "đăng xuất", alts: ["dang xuat", "thoát tài khoản", "đăng xuất tài khoản"], explain: "Đăng xuất để người khác không dùng được tài khoản của em." },
    { q: "Thông tin nào là thông tin cá nhân cần giữ gìn cẩn thận?", choices: ["Màu em thích", "Món ăn em thích", "Số điện thoại và địa chỉ nhà"], a: 2, explain: "Số điện thoại và địa chỉ nhà giúp người khác tìm ra em, nên cần được bảo vệ." }
  ]);

  EXT.items("tin", 3, "tinh-huong-an-toan", [
    { q: "Một người lạ nhắn: “Anh/chị là bạn của bố mẹ em, hãy gửi ảnh em và địa chỉ nhà nhé.” Em nên làm gì?", choices: ["Gửi ảnh và địa chỉ vì họ nói là bạn bố mẹ", "Không gửi và kể ngay cho bố mẹ", "Gửi ảnh nhưng không gửi địa chỉ"], a: 1, explain: "Không gửi thông tin cá nhân cho người chưa kiểm chứng; em cần hỏi bố mẹ ngay.", emoji: "🛡️" },
    { q: "Bạn em lỡ cho người khác biết mật khẩu tài khoản học tập. Lời khuyên nào tốt nhất?", choices: ["Không cần làm gì", "Đổi mật khẩu mới và báo người lớn", "Nói mật khẩu cho thêm bạn nữa"], a: 1, explain: "Mật khẩu đã bị lộ thì cần đổi ngay để bảo vệ tài khoản." },
    { q: "Em thấy một quảng cáo hiện lên: “Bấm vào đây nhận quà miễn phí!”. Em nên làm gì?", choices: ["Bấm ngay vì được tặng quà", "Gửi cho cả lớp bấm cùng", "Không bấm và hỏi người lớn"], a: 2, explain: "Quảng cáo lạ có thể dẫn đến trang web xấu hoặc lừa đảo." },
    { q: "Em muốn tải một trò chơi mới. Việc nào đúng nhất?", choices: ["Xin phép bố mẹ hoặc thầy cô trước khi tải", "Tải từ bất kì trang nào", "Tải rồi mới hỏi"], a: 0, explain: "Người lớn giúp em chọn nơi tải an toàn và nội dung phù hợp." },
    { q: "Đúng hay sai: Nếu một trang web hỏi họ tên, trường học, địa chỉ nhà của em thì em cứ nhập đầy đủ.", choices: ["Đúng", "Sai"], a: 1, explain: "Không nhập thông tin cá nhân khi chưa được người lớn đồng ý." },
    { q: "Bạn muốn chụp ảnh em đang thay đồ rồi đưa lên mạng. Em nên làm gì?", choices: ["Từ chối và báo người lớn", "Đồng ý vì bạn thân", "Đồng ý nhưng giấu bố mẹ"], a: 0, explain: "Em có quyền từ chối và cần báo người lớn khi bị đề nghị điều không an toàn." },
    { q: "Em nhận được tin nhắn doạ nạt từ một tài khoản lạ. Việc đúng là gì? (gõ 1–2 từ)", answer: "báo người lớn", alts: ["bao nguoi lon", "báo bố mẹ", "báo cho người lớn", "báo thầy cô"], explain: "Em cần chụp lại hoặc giữ nguyên tin nhắn và báo cho người lớn." },
    { q: "Khi dùng máy tính ở lớp, em thấy một bạn đang nhập mật khẩu. Em nên làm gì?", choices: ["Nhìn kĩ để nhớ mật khẩu", "Quay đi không nhìn", "Hỏi to mật khẩu là gì"], a: 1, explain: "Em tôn trọng bí mật và không nhìn trộm mật khẩu của bạn." },
    { q: "Mật khẩu nào vừa dễ nhớ vừa khó đoán hơn?", choices: ["Ten-ban + ngày sinh", "Ghép chữ và số theo câu em tự nghĩ, ví dụ: Meo3Ca@Be", "Chỉ gồm dãy số 1111"], a: 1, explain: "Mật khẩu ghép từ câu riêng của em, có chữ, số, kí tự sẽ khó đoán hơn." },
    { q: "Em đang xem video thì có bình luận xấu về một bạn. Em nên…", choices: ["Không chia sẻ, không cổ vũ và báo người lớn", "Chia sẻ cho nhiều người xem", "Viết thêm bình luận xấu"], a: 0, explain: "Em cần ứng xử văn minh và tránh lan truyền lời xấu." },
    { q: "Tệp tải về có tên lạ gửi từ người em không quen. Em nên làm gì trước khi mở?", choices: ["Mở ngay xem có gì", "Nhờ người lớn kiểm tra", "Gửi tiếp cho bạn bè"], a: 1, explain: "Tệp lạ có thể chứa phần mềm độc hại." },
    { q: "Bố mẹ cho em dùng máy tính 30 phút. Em đã học xong bài và còn 5 phút. Cách dùng hợp lí là gì?", choices: ["Dùng đúng thời gian rồi tắt máy và nghỉ ngơi", "Giấu bố mẹ dùng thêm cả giờ", "Dùng tiếp đến khi mỏi mắt mới thôi"], a: 0, explain: "Tuân thủ thời gian giúp em giữ sức khoẻ và thói quen tốt." }
  ]);

  EXT.items("tin", 3, "thiet-bi-vao-ra", [
    { q: "Bàn phím và chuột đều thuộc nhóm thiết bị nào?", choices: ["Thiết bị ra", "Thiết bị vào", "Thiết bị âm thanh"], a: 1, explain: "Cả hai đưa lệnh và thông tin của em vào máy tính.", emoji: "⌨️" },
    { q: "Đúng hay sai: Màn hình là thiết bị vào.", choices: ["Đúng", "Sai"], a: 1, explain: "Màn hình hiển thị thông tin từ máy tính ra nên là thiết bị ra.", emoji: "🖥️" },
    { q: "Máy in là thiết bị vào hay thiết bị ra? (gõ 1–2 từ)", answer: "thiết bị ra", alts: ["thiet bi ra", "ra"], explain: "Máy in đưa kết quả từ máy tính ra giấy.", emoji: "🖨️" },
    { q: "Thiết bị nào vừa đưa thông tin vào, vừa đưa thông tin ra khi em chạm tay vào nó?", choices: ["Màn hình cảm ứng", "Loa", "Máy in"], a: 0, explain: "Màn hình cảm ứng vừa hiển thị thông tin vừa nhận thao tác chạm của em.", emoji: "👆" },
    { q: "Em dùng camera để chụp ảnh gửi vào máy tính. Camera là thiết bị nào?", choices: ["Thiết bị ra", "Thiết bị vào", "Thiết bị lưu"], a: 1, explain: "Camera đưa hình ảnh vào máy tính." },
    { q: "Nhóm nào gồm một thiết bị vào và một thiết bị ra?", choices: ["Chuột và bàn phím", "Micro và máy quét", "Bàn phím và màn hình"], a: 2, explain: "Bàn phím là thiết bị vào, màn hình là thiết bị ra." },
    { q: "Em nghe nhạc bằng tai nghe. Tai nghe giúp đưa thông tin gì từ máy ra cho em?", choices: ["Hình ảnh", "Âm thanh", "Mùi hương"], a: 1, explain: "Tai nghe phát âm thanh của máy tính ra cho em nghe." },
    { q: "Khi em nói vào micro thì micro làm nhiệm vụ gì?", choices: ["Đưa giọng nói vào máy tính", "In giọng nói ra giấy", "Hiện hình lên màn hình"], a: 0, explain: "Micro thu âm thanh và đưa vào máy tính." },
    { q: "Chuột là thiết bị “vào” hay thiết bị “ra”? (gõ 1 từ: vào hoặc ra)", answer: "vào", alts: ["vao", "thiết bị vào", "thiet bi vao"], explain: "Chuột gửi thao tác của em vào máy tính.", emoji: "🖱️" },
    { q: "Thiết bị nào KHÔNG thuộc nhóm thiết bị ra?", choices: ["Loa", "Máy quét", "Máy in"], a: 1, explain: "Máy quét đưa hình ảnh vào máy tính nên là thiết bị vào." },
    { q: "Em gõ chữ bằng bàn phím và chữ hiện lên màn hình. Thiết bị vào và thiết bị ra ở đây lần lượt là gì?", choices: ["Màn hình – bàn phím", "Bàn phím – màn hình", "Loa – micro"], a: 1, explain: "Bàn phím đưa chữ vào, màn hình đưa chữ ra cho em xem." },
    { q: "Em muốn thu một lời chúc rồi nghe lại. Em cần dùng thiết bị vào nào và thiết bị ra nào?", choices: ["Micro và loa", "Máy quét và máy in", "Chuột và bàn phím"], a: 0, explain: "Micro thu giọng nói vào, loa phát lại ra." }
  ]);

  EXT.items("tin", 3, "buoc-thao-tac-loi", [
    { q: "Sắp xếp đúng các bước để đổi tên một tệp:", choices: ["Chọn tệp → nháy phải → chọn Rename → gõ tên mới → Enter", "Gõ tên mới → Enter → chọn tệp → chọn Rename", "Enter → chọn tệp → gõ tên mới"], a: 0, explain: "Phải chọn tệp và lệnh Rename trước, rồi mới gõ tên mới và nhấn Enter." },
    { q: "Sắp xếp đúng các bước để di chuyển một tệp sang thư mục khác:", choices: ["Mở thư mục đích → Paste → chọn tệp → Cut", "Chọn tệp → Cut → mở thư mục đích → Paste", "Chọn tệp → Paste → Cut"], a: 1, explain: "Chọn tệp, cắt, mở nơi cần chuyển đến rồi dán." },
    { q: "Em gõ tiếng Việt mà chữ hiện ra là «tieengs vieejt». Nguyên nhân dễ gặp nhất là gì?", choices: ["Chưa bật bộ gõ tiếng Việt", "Màn hình bị bẩn", "Chuột hết pin"], a: 0, explain: "Khi chưa bật bộ gõ tiếng Việt, các kí tự Telex hiện nguyên như vậy." },
    { q: "Em bấm nút in nhưng máy in báo hết giấy. Em nên làm gì? (gõ 1–2 từ)", answer: "thêm giấy", alts: ["them giay", "bỏ giấy", "nạp giấy", "cho giấy"], explain: "Máy in cần có giấy mới in được." },
    { q: "Đúng hay sai: Muốn xem lại một trang web vừa mở, em phải đóng trình duyệt rồi mở lại từ đầu.", choices: ["Đúng", "Sai"], a: 1, explain: "Em có thể dùng nút quay lại trên trình duyệt hoặc nhập lại địa chỉ." },
    { q: "Em nháy chuột vào biểu tượng nhưng con trỏ chuột biến thành hình vòng xoay và máy chậm. Em nên làm gì?", choices: ["Nháy liên tục thật nhanh", "Kiên nhẫn chờ máy xử lí xong", "Đập mạnh vào chuột"], a: 1, explain: "Vòng xoay cho biết máy đang xử lí; nháy liên tục sẽ làm máy chậm thêm." },
    { q: "Em muốn gõ chữ hoa «HÀ NỘI» nhưng chỉ ra chữ thường. Em nên kiểm tra gì?", choices: ["Đèn Caps Lock có sáng không", "Cáp loa", "Độ sáng màn hình"], a: 0, explain: "Bật Caps Lock giúp gõ chữ hoa liên tục." },
    { q: "Em đã lưu bài vào thư mục «Bài tập» nhưng khi mở thư mục «Tranh vẽ» không thấy. Lí do hợp lí nhất là gì?", choices: ["Tệp nằm ở thư mục khác chứ không mất", "Máy tính bị hỏng hoàn toàn", "Bàn phím bị lỗi"], a: 0, explain: "Mỗi tệp lưu ở một thư mục, em cần mở đúng thư mục để tìm thấy." },
    { q: "Em vừa xoá nhầm tệp. Thứ tự các bước để lấy lại tệp từ thùng rác là gì?", choices: ["Mở thùng rác → chọn tệp → chọn khôi phục (Restore)", "Chọn khôi phục → mở thùng rác → chọn tệp", "Xoá thêm tệp khác → mở thùng rác"], a: 0, explain: "Phải mở thùng rác và chọn tệp trước rồi mới khôi phục." },
    { q: "Lần đầu lưu một bài vẽ, máy hiện hộp thoại để em nhập thông tin gì cho tệp? (gõ 1 từ)", answer: "tên", alts: ["ten", "tên tệp", "ten tep"], explain: "Em cần đặt tên cho tệp rồi mới lưu." },
    { q: "Em muốn viết thư rồi in ra. Thứ tự nào hợp lí nhất?", choices: ["In → mở Word → gõ thư", "Mở Word → gõ thư → lưu → in", "Gõ thư → mở Word → in"], a: 1, explain: "Phải mở phần mềm, soạn thư rồi mới in." },
    { q: "Em cắm ổ USB vào máy nhưng máy không nhận. Em nên thử làm gì trước?", choices: ["Cắm vào cổng USB khác hoặc kiểm tra đã cắm chặt chưa", "Đổ nước vào cổng USB", "Gõ thật nhiều phím"], a: 0, explain: "Cổng USB lỏng hoặc không tiếp xúc tốt có thể khiến máy không nhận." }
  ]);
