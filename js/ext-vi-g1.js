/* Tiếng Việt lớp 1 – bổ sung câu hỏi (phần 1: chữ cái, ghép tiếng, thanh điệu, vần, chính tả) */
EXT.items("vi", 1, "chu-cai", [
  { q: "Chữ nào sau đây viết hoa?", choices: ["d", "D"], a: 1, explain: "D là chữ in hoa, d là chữ in thường." },
  { q: "Chữ in hoa của chữ “e” là chữ nào?", choices: ["F", "E", "C"], a: 1, explain: "Chữ e in hoa là E." },
  { q: "Chữ in thường của chữ “N” là chữ nào?", choices: ["h", "n", "m"], a: 1, explain: "Chữ N in hoa, chữ n in thường." },
  { q: "Chọn phụ âm trong các chữ â, ê, g:", choices: ["â", "ê", "g"], a: 2, explain: "g là phụ âm; â, ê là nguyên âm." },
  { q: "Chữ “ê” là nguyên âm hay phụ âm?", choices: ["phụ âm", "nguyên âm"], a: 1, explain: "ê là nguyên âm." },
  { q: "Chữ “h” có tên là gì?", choices: ["ca", "pê", "hát"], a: 2, explain: "Chữ h có tên là hát.", say: "hát" },
  { q: "Chữ “p” có tên là gì?", choices: ["bê", "pê", "tê"], a: 1, explain: "Chữ p có tên là pê.", say: "pê" },
  { q: "Chữ nào có tên là “đê”?", choices: ["d", "b", "đ"], a: 2, explain: "Chữ đ có tên là đê; chữ d có tên là dê.", say: "đê" },
  { q: "Chữ nào dưới đây có nét gạch ngang ở giữa?", choices: ["d", "b", "đ"], a: 2, explain: "Chữ đ có nét gạch ngang." },
  { q: "Nghe và chọn chữ đứng đầu của tiếng em vừa nghe.", choices: ["d", "p", "b"], a: 2, explain: "Tiếng “bàn” bắt đầu bằng âm b.", say: "bàn" },
  { q: "Viết chữ in hoa của chữ “h”.", answer: "H", explain: "Chữ h in hoa là H." },
  { q: "Trong các chữ a, b, c, chữ nào là nguyên âm? (gõ 1 chữ)", answer: "a", alts: ["A"], explain: "a là nguyên âm; b, c là phụ âm." }
]);
EXT.items("vi", 1, "ghep-tieng", [
  { q: "Ghép âm “d” với vần “ê” được tiếng nào?", choices: ["đê", "dê", "lê"], a: 1, explain: "d + ê = dê", say: "dê" },
  { q: "Ghép âm “s” với vần “ao” được tiếng nào?", choices: ["xao", "sau", "sao"], a: 2, explain: "s + ao = sao", say: "sao" },
  { q: "Ghép âm “x” với vần “e” được tiếng nào?", choices: ["xe", "xa", "se"], a: 0, explain: "x + e = xe", say: "xe" },
  { q: "Ghép âm “gh” với vần “ế” được tiếng nào?", choices: ["gế", "ghế", "kế"], a: 1, explain: "gh + ế = ghế", say: "ghế" },
  { q: "Ghép âm “v” với vần “ua” được tiếng nào?", choices: ["vua", "vưa", "vui"], a: 0, explain: "v + ua = vua", say: "vua" },
  { q: "Ghép âm “m” với vần “eo” và thêm dấu huyền được tiếng nào?", choices: ["méo", "mẻo", "mèo"], a: 2, explain: "m + eo + dấu huyền = mèo", say: "mèo" },
  { q: "Tiếng “thỏ” có âm đầu là âm nào?", choices: ["t", "th", "h"], a: 1, explain: "Tiếng thỏ bắt đầu bằng âm th.", say: "thỏ" },
  { q: "Tiếng nào có âm đầu “ngh”?", choices: ["ngô", "nghe", "nga"], a: 1, explain: "nghe bắt đầu bằng ngh; ngô, nga bắt đầu bằng ng.", say: "nghe" },
  { q: "Tên con vật trong tranh bắt đầu bằng âm nào?", emoji: "🐒", choices: ["ch", "th", "kh"], a: 2, explain: "Tiếng “khỉ” bắt đầu bằng âm kh.", say: "khỉ" },
  { q: "Điền âm đầu để được tên con vật trong tranh: …ươu", emoji: "🦌", answer: "h", explain: "h + ươu = hươu" },
  { q: "Điền âm đầu để được tên con vật trong tranh: …ua", emoji: "🦀", answer: "c", explain: "c + ua = cua" },
  { q: "Ghép âm “s” với vần “ách” được tiếng gì? (gõ 1 tiếng)", answer: "sách", alts: ["sach"], explain: "s + ách = sách" }
]);
EXT.items("vi", 1, "thanh-dieu", [
  { q: "Thêm dấu sắc (´) vào tiếng “bo” được tiếng nào?", choices: ["bò", "bó", "bỏ"], a: 1, explain: "bo + dấu sắc = bó", say: "bó" },
  { q: "Thêm dấu ngã (~) vào tiếng “cu” được tiếng nào?", choices: ["cụ", "củ", "cũ"], a: 2, explain: "cu + dấu ngã = cũ", say: "cũ" },
  { q: "Đổi dấu của tiếng “lá” thành dấu nặng được tiếng nào?", choices: ["là", "lạ", "lả"], a: 1, explain: "lá đổi sang dấu nặng là lạ.", say: "lạ" },
  { q: "Tiếng “gà” có dấu thanh nào?", choices: ["dấu sắc", "dấu huyền", "dấu hỏi"], a: 1, explain: "Tiếng gà có dấu huyền.", say: "gà" },
  { q: "Tiếng “củ” có dấu thanh nào?", choices: ["dấu hỏi", "dấu ngã", "dấu nặng"], a: 0, explain: "Tiếng củ có dấu hỏi.", say: "củ" },
  { q: "Tiếng nào dưới đây có dấu ngã?", choices: ["mở", "mỡ", "mợ"], a: 1, explain: "mỡ có dấu ngã; mở có dấu hỏi; mợ có dấu nặng." },
  { q: "Tiếng nào dưới đây có dấu hỏi?", choices: ["cố", "cổ", "cỗ"], a: 1, explain: "cổ có dấu hỏi; cố có dấu sắc; cỗ có dấu ngã." },
  { q: "Tiếng nào dưới đây có thanh ngang (không dấu)?", choices: ["xè", "xé", "xe"], a: 2, explain: "xe không có dấu thanh." },
  { q: "Dấu nào được viết dưới chữ cái?", choices: ["dấu sắc", "dấu nặng", "dấu ngã"], a: 1, explain: "Dấu nặng là dấu chấm viết dưới chữ cái." },
  { q: "Dấu “ ´ ” gọi là dấu gì?", choices: ["dấu hỏi", "dấu sắc", "dấu huyền"], a: 1, explain: "Dấu ´ là dấu sắc." },
  { q: "Tiếng “nhà” có dấu thanh nào? (gõ: sắc, huyền, hỏi, ngã hoặc nặng)", answer: "huyền", alts: ["dấu huyền", "huyen", "dau huyen"], explain: "Tiếng nhà có dấu huyền.", say: "nhà" },
  { q: "Bỏ dấu thanh ở tiếng “mẹ” được tiếng nào? (gõ 1 tiếng)", answer: "me", explain: "mẹ bỏ dấu nặng là me." }
]);
EXT.items("vi", 1, "van-thuong-gap", [
  { q: "Tiếng nào có vần “êp”?", choices: ["nếm", "nếp", "nép"], a: 1, explain: "nếp có vần êp.", say: "nếp" },
  { q: "Tiếng nào có vần “ôn”?", choices: ["bón", "bống", "bốn"], a: 2, explain: "bốn có vần ôn; bón có vần on; bống có vần ông.", say: "bốn" },
  { q: "Tiếng nào có vần “ơn”?", choices: ["cơm", "cơn", "cam"], a: 1, explain: "cơn có vần ơn; cơm có vần ơm.", say: "cơn" },
  { q: "Tiếng nào có vần “eo”?", choices: ["kén", "kệ", "kẹo"], a: 2, explain: "kẹo có vần eo.", say: "kẹo" },
  { q: "Tiếng nào có vần “ai”?", choices: ["máy", "mát", "mái"], a: 2, explain: "mái có vần ai; máy có vần ay.", say: "mái" },
  { q: "Tiếng nào có vần “oi”?", choices: ["đồi", "đói", "đội"], a: 1, explain: "đói có vần oi; đồi, đội có vần ôi.", say: "đói" },
  { q: "Tiếng nào có vần “ui”?", choices: ["túi", "tối", "tôi"], a: 0, explain: "túi có vần ui.", say: "túi" },
  { q: "Tiếng nào có vần “ua”?", choices: ["cưa", "cua", "câu"], a: 1, explain: "cua có vần ua; cưa có vần ưa.", say: "cua" },
  { q: "Tiếng nào có vần “iêu”?", choices: ["chiếc", "chiều", "chiêm"], a: 1, explain: "chiều có vần iêu.", say: "chiều" },
  { q: "Điền vần vào chỗ trống: ng… (tranh con ngựa)", emoji: "🐴", choices: ["ưa", "ua", "ia"], a: 0, explain: "ng + ưa + dấu nặng = ngựa", say: "ngựa" },
  { q: "Tiếng “hoa” có vần gì? (gõ vần)", answer: "oa", explain: "hoa gồm âm h và vần oa.", say: "hoa" },
  { q: "Tiếng “chuối” có vần gì? (gõ vần)", answer: "uối", alts: ["uoi"], explain: "chuối gồm âm ch và vần uối.", say: "chuối" }
]);
EXT.items("vi", 1, "chinh-ta", [
  { q: "Điền c hay k: …ây", emoji: "🌳", choices: ["k", "c"], a: 1, explain: "Viết là cây (trước â ta viết c).", say: "cây" },
  { q: "Điền c hay k: cái …éo", emoji: "✂️", choices: ["k", "c"], a: 0, explain: "Viết là kéo (trước e ta viết k).", say: "cái kéo" },
  { q: "Điền c hoặc k: cái …ẹp tóc", answer: "k", explain: "Viết là kẹp (trước e ta viết k)." },
  { q: "Điền g hoặc gh: …ấu bông", emoji: "🧸", answer: "g", explain: "Viết là gấu (trước â ta viết g)." },
  { q: "Điền g hay gh: …é thăm bà", choices: ["gh", "g"], a: 0, explain: "Viết là ghé (trước e ta viết gh).", say: "ghé thăm bà" },
  { q: "Điền g hay gh: cái …ương", emoji: "🪞", choices: ["g", "gh"], a: 0, explain: "Viết là gương (trước ư ta viết g).", say: "cái gương" },
  { q: "Điền ng hay ngh: củ …ệ", choices: ["ngh", "ng"], a: 0, explain: "Viết là nghệ (trước ê ta viết ngh).", say: "củ nghệ" },
  { q: "Điền ng hay ngh: …ồi học ngay ngắn", choices: ["ng", "ngh"], a: 0, explain: "Viết là ngồi (trước ô ta viết ng).", say: "ngồi học ngay ngắn" },
  { q: "Điền ng hay ngh: quả cam …ọt", choices: ["ngh", "ng"], a: 1, explain: "Viết là ngọt (trước ọ ta viết ng).", say: "quả cam ngọt" },
  { q: "Điền ng hoặc ngh: …ôi sao sáng", emoji: "🌟", answer: "ng", explain: "Viết là ngôi (trước ô ta viết ng)." },
  { q: "Từ nào viết đúng chính tả?", choices: ["ngày hội", "nghày hội", "ngầy hội"], a: 0, explain: "Viết đúng là “ngày hội”." },
  { q: "Từ nào viết sai chính tả?", choices: ["con cá", "cái gế", "quả cam"], a: 1, explain: "Trước ê ta viết gh: “cái ghế”." }
]);
  EXT.items("vi", 1, "tu-tranh", [
    { q: "Tranh vẽ con vật nào?", emoji: "🐸", choices: ["ếch", "rùa", "cá"], a: 0, explain: "Tranh vẽ con ếch.", say: "ếch" },
    { q: "Con vật có chiếc mai trên lưng trong tranh là con gì?", emoji: "🐢", choices: ["ốc", "rùa", "ếch"], a: 1, explain: "Tranh vẽ con rùa.", say: "rùa" },
    { q: "Con vật bay lượn trên hoa trong tranh là con gì?", emoji: "🦋", choices: ["ong", "kiến", "bướm"], a: 2, explain: "Tranh vẽ con bướm.", say: "bướm" },
    { q: "Tranh vẽ gì trên bầu trời ban ngày?", emoji: "☀️", choices: ["mặt trăng", "mặt trời", "ngôi sao"], a: 1, explain: "Tranh vẽ mặt trời.", say: "mặt trời" },
    { q: "Tranh vẽ củ gì màu cam?", emoji: "🥕", choices: ["cà rốt", "cà chua", "rau cải"], a: 0, explain: "Tranh vẽ củ cà rốt.", say: "cà rốt" },
    { q: "Em nhìn tranh và chọn từ chỉ nơi em đến học:", emoji: "🏫", choices: ["chợ", "nhà", "trường"], a: 2, explain: "Tranh vẽ ngôi trường.", say: "trường" },
    { q: "Em nhìn tranh và chọn từ chỉ đồ dùng để viết:", emoji: "✏️", choices: ["cặp", "bút chì", "thước"], a: 1, explain: "Tranh vẽ chiếc bút chì.", say: "bút chì" },
    { q: "Từ nào chỉ đồ dùng trong nhà bếp?", choices: ["nồi", "mũ", "sách"], a: 0, explain: "nồi dùng để nấu ăn." },
    { q: "Tiếng nào ghép với “hoa” thành từ “hoa …”?", choices: ["hòng", "hồng", "hổng"], a: 1, explain: "Ta nói “hoa hồng”.", say: "hoa hồng" },
    { q: "Tranh vẽ con vật gì? (gõ 1 từ)", emoji: "🐷", answer: "lợn", alts: ["heo", "con lợn", "con heo"], explain: "Tranh vẽ con lợn.", say: "lợn" },
    { q: "Tranh vẽ con vật gì biết làm mật? (gõ 1 từ)", emoji: "🐝", answer: "ong", alts: ["con ong"], explain: "Tranh vẽ con ong.", say: "ong" },
    { q: "Tranh vẽ quả gì? (gõ tên quả)", emoji: "🍉", answer: "dưa hấu", alts: ["dua hau", "quả dưa hấu"], explain: "Tranh vẽ quả dưa hấu.", say: "dưa hấu" }
  ]);
  EXT.items("vi", 1, "cau-tu", [
    { q: "Câu “Bà kể chuyện cho em nghe.” có mấy tiếng?", choices: ["5", "6", "7"], a: 1, explain: "Bà – kể – chuyện – cho – em – nghe: 6 tiếng." },
    { q: "Câu “Bạn Lan hát rất hay.” có mấy tiếng?", choices: ["4", "6", "5"], a: 2, explain: "Bạn – Lan – hát – rất – hay: 5 tiếng." },
    { q: "Từ nào dưới đây có hai tiếng?", choices: ["bàn", "gà", "cô giáo"], a: 2, explain: "cô giáo gồm hai tiếng: cô – giáo." },
    { q: "Sắp xếp các từ thành câu đúng: bạn – chơi – em – với", choices: ["Em chơi với bạn.", "Với em chơi bạn.", "Bạn với chơi em."], a: 0, explain: "Câu đúng là “Em chơi với bạn.”" },
    { q: "Sắp xếp các từ thành câu đúng: con – mèo – bắt – chuột", choices: ["Mèo chuột bắt con.", "Bắt con mèo chuột.", "Con mèo bắt chuột."], a: 2, explain: "Câu đúng là “Con mèo bắt chuột.”" },
    { q: "Chọn câu hỏi trong các câu sau:", choices: ["Hôm nay trời đẹp.", "Hôm nay là thứ ba.", "Hôm nay là thứ mấy?"], a: 2, explain: "Câu hỏi có dấu chấm hỏi ở cuối." },
    { q: "Điền dấu vào cuối câu: Em đã làm xong bài tập chưa…", choices: [".", "?", "!"], a: 1, explain: "Đây là câu hỏi nên dùng dấu chấm hỏi." },
    { q: "Chọn câu viết hoa đúng:", choices: ["Mẹ em tên là hoa.", "Mẹ em tên là Hoa.", "mẹ em tên là Hoa."], a: 1, explain: "Chữ đầu câu và tên riêng Hoa phải viết hoa." },
    { q: "Chọn từ điền vào chỗ trống: Mẹ … cơm cho cả nhà.", choices: ["đọc", "chạy", "nấu"], a: 2, explain: "Ta nói “Mẹ nấu cơm cho cả nhà.”", say: "Mẹ nấu cơm cho cả nhà." },
    { q: "Câu “Em đi học.” có mấy tiếng? (viết bằng số)", answer: "3", alts: ["ba"], explain: "Em – đi – học: 3 tiếng." },
    { q: "Câu “Hôm nay em đi học sớm.” có mấy tiếng? (viết bằng số)", answer: "6", alts: ["sáu"], explain: "Hôm – nay – em – đi – học – sớm: 6 tiếng." },
    { q: "Điền một từ vào chỗ trống: Con … kêu meo meo. (gõ 1 từ)", answer: "mèo", alts: ["con mèo"], explain: "Con mèo kêu meo meo.", say: "Con mèo kêu meo meo." }
  ]);
  EXT.items("vi", 1, "van-kho", [
    { q: "Tiếng nào có vần “oai”?", choices: ["khoan", "khoai", "khoang"], a: 1, explain: "khoai có vần oai.", say: "khoai" },
    { q: "Tiếng nào có vần “oan”?", choices: ["toát", "tuần", "toán"], a: 2, explain: "toán có vần oan.", say: "toán" },
    { q: "Tiếng nào có vần “oay”?", choices: ["xoay", "xoa", "xoài"], a: 0, explain: "xoay có vần oay.", say: "xoay" },
    { q: "Tiếng nào có vần “ươc”?", choices: ["bướm", "bướng", "bước"], a: 2, explain: "bước có vần ươc.", say: "bước" },
    { q: "Tiếng nào có vần “ươn”?", choices: ["vương", "vườn", "vượt"], a: 1, explain: "vườn có vần ươn.", say: "vườn" },
    { q: "Tiếng nào có vần “iêc”?", choices: ["xiếc", "xiết", "xiêng"], a: 0, explain: "xiếc có vần iêc (xem xiếc).", say: "xiếc" },
    { q: "Tiếng nào có vần “uông”?", choices: ["chuột", "chuông", "chuốc"], a: 1, explain: "chuông có vần uông.", say: "chuông" },
    { q: "Tiếng nào có vần “uôc”?", choices: ["cuốn", "cuống", "cuốc"], a: 2, explain: "cuốc có vần uôc.", say: "cuốc" },
    { q: "Điền vần vào chỗ trống: ch… (tranh con chuột)", emoji: "🐭", choices: ["uôt", "uôc", "uôn"], a: 0, explain: "ch + uôt + dấu nặng = chuột", say: "chuột" },
    { q: "Tiếng “khoanh” có vần gì? (gõ vần)", answer: "oanh", explain: "khoanh gồm âm kh và vần oanh.", say: "khoanh" },
    { q: "Tiếng “khoai” có vần gì? (gõ vần)", answer: "oai", explain: "khoai gồm âm kh và vần oai.", say: "khoai" },
    { q: "Tiếng “thuyền” có vần gì? (gõ vần)", answer: "uyên", alts: ["uyen"], explain: "thuyền gồm âm th và vần uyên.", say: "thuyền" }
  ]);
  EXT.items("vi", 1, "phan-biet-am", [
    { q: "Điền ch hay tr: …ai nước", choices: ["ch", "tr"], a: 0, explain: "Viết là chai.", say: "chai nước" },
    { q: "Điền ch hay tr: …ái cây", choices: ["ch", "tr"], a: 1, explain: "Viết là trái cây.", say: "trái cây" },
    { q: "Điền ch hoặc tr: …ồng cây", answer: "tr", explain: "Viết là trồng cây." },
    { q: "Điền s hay x: …ương mù", choices: ["x", "s"], a: 1, explain: "Viết là sương mù.", say: "sương mù" },
    { q: "Điền s hay x: …ôi", emoji: "🍚", choices: ["s", "x"], a: 1, explain: "Viết là xôi.", say: "xôi" },
    { q: "Điền s hoặc x: lá …anh", answer: "x", explain: "Viết là lá xanh." },
    { q: "Điền r, d hay gi: …ừa", emoji: "🥥", choices: ["r", "gi", "d"], a: 2, explain: "Viết là dừa.", say: "dừa" },
    { q: "Điền r, d hay gi: tờ …ấy", choices: ["d", "gi", "r"], a: 1, explain: "Viết là giấy.", say: "tờ giấy" },
    { q: "Điền r, d hay gi: …ễ cây", choices: ["gi", "r", "d"], a: 1, explain: "Viết là rễ cây.", say: "rễ cây" },
    { q: "Điền l hay n: chiếc …ược", choices: ["n", "l"], a: 1, explain: "Viết là lược.", say: "chiếc lược" },
    { q: "Điền l hay n: …ửa", emoji: "🔥", choices: ["l", "n"], a: 0, explain: "Viết là lửa.", say: "lửa" },
    { q: "Điền l hoặc n: chiếc …ón", emoji: "👒", answer: "n", explain: "Viết là nón." }
  ]);
  EXT.items("vi", 1, "trai-nghia-nhom-tu", [
    { q: "Từ trái nghĩa với “dày” là từ nào?", choices: ["mỏng", "to", "đầy"], a: 0, explain: "dày – mỏng là hai từ trái nghĩa." },
    { q: "Từ trái nghĩa với “rộng” là từ nào?", choices: ["dài", "hẹp", "cao"], a: 1, explain: "rộng – hẹp là hai từ trái nghĩa." },
    { q: "Từ trái nghĩa với “béo” là từ nào?", choices: ["thấp", "nhỏ", "gầy"], a: 2, explain: "béo – gầy là hai từ trái nghĩa." },
    { q: "Từ trái nghĩa với “mềm” là từ nào?", choices: ["cứng", "nhẹ", "ngọt"], a: 0, explain: "mềm – cứng là hai từ trái nghĩa." },
    { q: "Từ trái nghĩa với “khô” là từ nào?", choices: ["mát", "ướt", "sạch"], a: 1, explain: "khô – ướt là hai từ trái nghĩa." },
    { q: "Từ trái nghĩa với “khỏe” là từ nào?", choices: ["mạnh", "to", "yếu"], a: 2, explain: "khỏe – yếu là hai từ trái nghĩa." },
    { q: "Trong các từ ghế, bàn, tủ, hoa, từ nào khác nhóm?", choices: ["ghế", "bàn", "tủ", "hoa"], a: 3, explain: "ghế, bàn, tủ là đồ dùng trong nhà; hoa là cây cối." },
    { q: "Từ nào chỉ nghề nghiệp?", choices: ["con cá", "bác sĩ", "cái bút"], a: 1, explain: "bác sĩ là một nghề." },
    { q: "Từ nào chỉ phương tiện giao thông?", choices: ["quả cam", "cái nồi", "xe đạp"], a: 2, explain: "xe đạp là phương tiện để đi lại." },
    { q: "Điền từ trái nghĩa: Đường xa – đường …", answer: "gần", explain: "xa – gần là hai từ trái nghĩa." },
    { q: "Điền từ trái nghĩa: Phòng sáng – phòng …", answer: "tối", explain: "sáng – tối là hai từ trái nghĩa." },
    { q: "Điền từ trái nghĩa: Bài dễ – bài …", answer: "khó", alts: ["khó khăn"], explain: "dễ – khó là hai từ trái nghĩa." }
  ]);
  EXT.items("vi", 1, "cau-do-thanh-ngu", [
    { q: "Con gì sống ở ao, kêu “quạc quạc”, bơi giỏi?", choices: ["con chó", "con vịt", "con trâu"], a: 1, explain: "Đó là con vịt." },
    { q: "Con gì có chiếc mai cứng trên lưng, bò rất chậm?", choices: ["con thỏ", "con ong", "con rùa"], a: 2, explain: "Đó là con rùa." },
    { q: "Con gì chăm chỉ bay đi hút mật hoa để làm mật?", choices: ["con ong", "con kiến", "con ruồi"], a: 0, explain: "Đó là con ong." },
    { q: "Quả gì có nhiều múi, vỏ màu cam, vắt lấy nước uống được?", choices: ["quả chuối", "quả cam", "quả dưa hấu"], a: 1, explain: "Đó là quả cam." },
    { q: "Cái gì dùng để quét nhà, quét sân?", choices: ["cái bát", "cái gối", "cái chổi"], a: 2, explain: "Đó là cái chổi." },
    { q: "Cái gì có kim ngắn, kim dài, giúp em biết giờ?", choices: ["đồng hồ", "cái thước", "quyển vở"], a: 0, explain: "Đó là chiếc đồng hồ." },
    { q: "Điền từ còn thiếu: Có chí thì …", choices: ["hỏng", "nên", "mệt"], a: 1, explain: "“Có chí thì nên” nghĩa là có quyết tâm thì sẽ thành công." },
    { q: "Điền từ còn thiếu: Nước chảy đá …", choices: ["vỡ", "tan", "mòn"], a: 2, explain: "“Nước chảy đá mòn” nghĩa là kiên trì thì việc khó cũng làm được." },
    { q: "Câu “Có chí thì nên” khuyên ta điều gì?", choices: ["Cố gắng thì sẽ thành công", "Chỉ cần chơi thật nhiều", "Phải ngủ thật nhiều"], a: 0, explain: "Câu này khuyên ta có quyết tâm và cố gắng." },
    { q: "Điền từ còn thiếu: Chậm như … (gõ 1 từ)", answer: "rùa", alts: ["con rùa"], explain: "Ta nói “chậm như rùa”." },
    { q: "Điền từ còn thiếu: Khỏe như … (gõ 1 từ)", answer: "voi", alts: ["con voi"], explain: "Ta nói “khỏe như voi”." },
    { q: "Con gì sống ở ao, nhảy tùm xuống nước, kêu “ộp ộp”? (gõ 1 từ)", answer: "ếch", alts: ["con ếch"], explain: "Đó là con ếch." }
  ]);
    EXT.passages("vi", 1, "doc-hieu", [
      { title: "Chú gà trống", text: "Sáng sớm, gà trống gáy ò ó o. Chú có bộ lông óng ánh và chiếc mào đỏ chót. Tiếng gáy của chú gọi mọi người thức dậy. Em rất thích chú gà trống.", qs: [
        { q: "Gà trống gáy vào lúc nào?", choices: ["sáng sớm", "buổi tối", "buổi trưa"], a: 0, explain: "Sáng sớm, gà trống gáy ò ó o." },
        { q: "Chiếc mào của gà trống có màu gì?", choices: ["xanh", "đỏ", "trắng"], a: 1, explain: "Chú có chiếc mào đỏ chót." },
        { q: "Tiếng gáy của gà trống làm gì?", choices: ["ru em bé ngủ", "đuổi chuột", "gọi mọi người thức dậy"], a: 2, explain: "Tiếng gáy của chú gọi mọi người thức dậy." },
        { q: "Em thấy thế nào về chú gà trống?", choices: ["rất thích", "rất sợ", "không thích"], a: 0, explain: "Em rất thích chú gà trống." }
      ]},
      { title: "Em đánh răng", text: "Buổi tối, trước khi đi ngủ, em đánh răng. Em lấy một chút kem đánh răng lên bàn chải. Em chải răng thật sạch rồi súc miệng bằng nước. Mẹ khen em ngoan.", qs: [
        { q: "Em đánh răng vào lúc nào?", choices: ["trước khi đi ngủ", "sau khi ngủ dậy", "trước khi đi học"], a: 0, explain: "Buổi tối, trước khi đi ngủ, em đánh răng." },
        { q: "Em lấy kem đánh răng lên cái gì?", choices: ["cái cốc", "bàn chải", "cái khăn"], a: 1, explain: "Em lấy kem đánh răng lên bàn chải." },
        { q: "Chải răng sạch xong, em làm gì?", choices: ["đi chơi", "ăn kẹo", "súc miệng bằng nước"], a: 2, explain: "Em súc miệng bằng nước." },
        { q: "Mẹ khen em thế nào?", choices: ["ngoan", "chậm", "giỏi vẽ"], a: 0, explain: "Mẹ khen em ngoan." }
      ]},
      { title: "Quả cam của bà", text: "Bà cho em một quả cam. Quả cam tròn và vàng ươm. Em bóc vỏ, mùi thơm lan khắp nhà. Em chia cam cho em trai. Hai anh em cùng ăn thật vui.", qs: [
        { q: "Ai cho em quả cam?", choices: ["mẹ", "bà", "cô giáo"], a: 1, explain: "Bà cho em một quả cam." },
        { q: "Quả cam thế nào?", choices: ["tròn và vàng ươm", "dài và xanh", "nhỏ và đỏ"], a: 0, explain: "Quả cam tròn và vàng ươm." },
        { q: "Em chia cam cho ai?", choices: ["bạn Lan", "em trai", "chú chó"], a: 1, explain: "Em chia cam cho em trai." },
        { q: "Việc làm của em cho thấy em là người thế nào?", choices: ["biết chia sẻ", "tham ăn", "hay giận"], a: 0, explain: "Em chia cam cho em trai nên em biết chia sẻ." }
      ]}
    ]);
    EXT.passages("vi", 1, "doc-hieu-nang-cao", [
      { title: "Bụi hoa hồng", text: "Trước cửa nhà em có một bụi hoa hồng. Hoa nở đỏ thắm và thơm dịu. Trên cành hồng có nhiều gai nhọn. Mỗi sáng, em tưới nước cho bụi hoa. Những chú bướm bay đến đậu trên cánh hoa. Em rất yêu bụi hoa của mình.", qs: [
        { q: "Bụi hoa hồng ở đâu?", choices: ["trước cửa nhà em", "trong lớp học", "ngoài chợ"], a: 0, explain: "Trước cửa nhà em có một bụi hoa hồng." },
        { q: "Trên cành hồng có gì nhọn?", choices: ["lá", "gai", "nụ"], a: 1, explain: "Trên cành hồng có nhiều gai nhọn." },
        { q: "Mỗi sáng, em làm gì cho bụi hoa?", choices: ["bón phân", "cắt cành", "tưới nước"], a: 2, explain: "Mỗi sáng, em tưới nước cho bụi hoa." },
        { q: "Con vật nào bay đến đậu trên cánh hoa?", choices: ["bướm", "ong vò vẽ", "chim sẻ"], a: 0, explain: "Những chú bướm bay đến đậu trên cánh hoa." }
      ]},
      { title: "Chiếc bút rơi", text: "Giờ ra chơi, Hùng thấy một chiếc bút đẹp rơi dưới sân. Hùng nhặt lên rồi đi hỏi các bạn. Minh đang khóc vì bị mất bút. Hùng trả chiếc bút cho Minh. Minh cảm ơn Hùng. Cô giáo khen Hùng là bạn thật thà.", qs: [
        { q: "Hùng nhặt được gì dưới sân?", choices: ["quyển vở", "chiếc mũ", "chiếc bút"], a: 2, explain: "Hùng thấy một chiếc bút đẹp rơi dưới sân." },
        { q: "Vì sao Minh khóc?", choices: ["bị mất bút", "bị ngã", "bị cô mắng"], a: 0, explain: "Minh đang khóc vì bị mất bút." },
        { q: "Hùng đã làm gì với chiếc bút?", choices: ["giữ lại cho mình", "trả cho Minh", "vứt đi"], a: 1, explain: "Hùng trả chiếc bút cho Minh." },
        { q: "Cô giáo khen Hùng là bạn thế nào?", choices: ["thật thà", "chạy nhanh", "vẽ đẹp"], a: 0, explain: "Cô giáo khen Hùng là bạn thật thà." }
      ]},
      { title: "Đàn kiến chăm chỉ", text: "Trời sắp mưa. Đàn kiến rủ nhau tha mồi về tổ. Con nào cũng bận rộn và chăm chỉ. Nhờ vậy, mùa mưa kiến có đủ thức ăn. Em muốn học chăm chỉ như đàn kiến.", qs: [
        { q: "Trời sắp thế nào?", choices: ["nắng", "mưa", "gió to"], a: 1, explain: "Trời sắp mưa." },
        { q: "Đàn kiến tha gì về tổ?", choices: ["lá cây", "hạt cát", "mồi"], a: 2, explain: "Đàn kiến rủ nhau tha mồi về tổ." },
        { q: "Nhờ đâu mùa mưa kiến có đủ thức ăn?", choices: ["nhờ chăm chỉ làm việc", "nhờ ngủ nhiều", "nhờ đi chơi"], a: 0, explain: "Kiến chăm chỉ nên có đủ thức ăn." },
        { q: "Em muốn học tập như ai?", choices: ["đàn kiến", "chú mèo", "con ve sầu"], a: 0, explain: "Em muốn học chăm chỉ như đàn kiến." }
      ]}
    ]);
    EXT.prompts("vi", 1, "viet-cau", [
      { title: "Viết về món ăn em thích", ask: "Em hãy viết 2–3 câu về một món ăn em thích.", tips: ["Nói tên món ăn.", "Nói món ăn có vị thế nào.", "Chữ đầu câu viết hoa, cuối câu đặt dấu chấm."], outline: ["Em thích món ăn gì?", "Món ăn đó ngon như thế nào?", "Ai thường nấu cho em?"], sample: "Em thích ăn canh rau. Canh rau nóng và rất ngon. Mẹ thường nấu cho em." },
      { title: "Viết về đồ dùng học tập", ask: "Em hãy viết 2–3 câu về một đồ dùng học tập của em.", tips: ["Nói tên đồ dùng và màu sắc.", "Nói em dùng nó để làm gì.", "Nhớ giữ gìn đồ dùng cẩn thận."], outline: ["Đồ dùng đó là gì?", "Nó có màu gì?", "Em dùng nó để làm gì?"], sample: "Em có một chiếc bút chì. Bút chì có màu xanh. Em dùng bút để viết bài." },
      { title: "Viết về gia đình em", ask: "Em hãy viết 2–3 câu về gia đình em.", tips: ["Nói nhà em có những ai.", "Nói tình cảm của em với mọi người.", "Chữ đầu câu viết hoa, cuối câu đặt dấu chấm."], outline: ["Nhà em có mấy người?", "Mọi người thương em thế nào?", "Em muốn nói gì với gia đình?"], sample: "Nhà em có bốn người. Bố mẹ em rất thương em. Em yêu gia đình của em." }
    ]);
