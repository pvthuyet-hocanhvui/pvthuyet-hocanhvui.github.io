# Học Vui – Tiếng Anh, Toán, Tiếng Việt

Ứng dụng web học miễn phí cho học sinh tiểu học (và người lớn học tiếng Anh), chạy hoàn toàn trên trình duyệt (HTML/CSS/JS thuần, không cần server, không thu thập dữ liệu).

## Tính năng
- Chọn lớp 1–5 rồi chọn môn: **Tiếng Anh**, **Toán**, **Tiếng Việt**, **Tự nhiên và Xã hội** (lớp 1–3), **Khoa học** và **Lịch sử và Địa lí** (lớp 4–5), **Tin học** (lớp 3–5). Mỗi môn có phần **Cơ bản** (bám chương trình GDPT 2018, bộ Kết nối tri thức với cuộc sống) và **Nâng cao**. Người lớn có thêm A1, A2, B1 và hai cấp **IT cơ bản**, **IT System** (tiếng Anh cho IT support, quản trị hệ thống, DevOps).
- Tiếng Anh: thẻ từ vựng lặp lại ngắt quãng (Leitner), trắc nghiệm hỗn hợp, luyện nghe, luyện nói với micro (Web Speech API, chấm điểm phát âm), hội thoại mẫu chọn vai A/B và **Ghép câu** (sắp xếp từ thành câu theo nghĩa, nghe rồi sắp xếp, chọn nghĩa của câu; lấy câu từ ví dụ và hội thoại).
- Toán: đề sinh ngẫu nhiên theo từng chủ đề nên không bao giờ hết bài; trắc nghiệm hoặc gõ đáp án, có lời giải sau mỗi câu. Trước khi trả lời có nút **Gợi ý cách làm** (mẹo theo chủ đề) và **Xem các bước** (lời giải đã che đáp án).
- Tiếng Việt: chính tả, từ và câu, đọc hiểu (có nghe đọc), tập làm văn có gợi ý, dàn ý và bài mẫu, **Xem tranh kể chuyện** lớp 1–5 (tranh minh họa, gợi ý từng tranh, kể bằng giọng nói hoặc viết, kiểm tra các ý chính, bài mẫu).
- **Luyện thông minh** và thẻ **Hôm nay em nên làm gì?**: chọn câu theo chủ đề bé hay sai, nhắc ôn lỗi sai và thẻ từ vựng đến hạn, chỉ mở chủ đề nâng cao khi cơ bản đã vững. Chạy ngay trên máy, không cần máy chủ.
- Trò chơi **Đố vui dân gian**: câu đố theo 6 nhóm, 3 mức khó, có gợi ý.
- **Trò chơi** (tab riêng): **robot lập trình** (lắp ráp robot, ghép khối lệnh tiến/quay/lặp qua 10 màn, nhận sao theo số khối lệnh), cờ vua (đấu với máy 3 mức, có gợi ý và đi lại), xếp hình kiểu Tetris, bóng bay toán học, lật thẻ ghi nhớ, xếp chữ cái, bảng cửu chương tính nhanh, tập viết chữ và số bằng ngón tay, nghe viết chính tả (tiếng Việt và tiếng Anh).
- **Thử thách** (tab riêng cạnh Trang chủ): thử thách hằng ngày (5 câu nhiều môn, thưởng sao), gợi ý "Hôm nay em nên làm gì?", luyện thông minh, sổ tay lỗi sai (nhắc ôn theo lịch), đề kiểm tra có bấm giờ (học kì 1, học kì 2, cả năm). **Thêm**: cửa hàng, bảng xếp hạng, khu vực phụ huynh, hướng dẫn cho phụ huynh (`#/guide`), danh sách từ vựng.
- **Bài của cô** (`#/homework`): đưa đề bài cô giáo giao (ảnh chụp, PDF, Word .docx, văn bản gõ/dán) vào ứng dụng, tự tách thành câu hỏi trắc nghiệm hoặc điền đáp án, kiểm tra và sửa lại, rồi làm như bài luyện tập. Đọc tệp và nhận dạng chữ chạy ngay trên máy; có câu lệnh mẫu để nhờ AI ngoài chuyển đề thành định dạng dán được; chia sẻ bài bằng tệp .json.
- **Gia đình**: cửa hàng đổi sao lấy nhân vật và khung ảnh, bảng xếp hạng giữa các bé trên cùng thiết bị, khu vực phụ huynh có mã PIN (báo cáo 7 ngày, chủ đề mạnh/yếu, đặt mục tiêu), chuyển dữ liệu sang thiết bị khác bằng mã hoặc tệp (không dùng máy chủ).
- Nhiều người học trên cùng một thiết bị (ví dụ Cún, Tý): mỗi người có tiến độ riêng, không cần mật khẩu. Dữ liệu lưu trong trình duyệt, không đồng bộ giữa các thiết bị (dùng Chuyển dữ liệu hoặc Sao lưu/Khôi phục để chuyển).
- Sao, XP, chuỗi ngày, mục tiêu hằng ngày, huy hiệu, biểu đồ 14 ngày; sao theo từng chủ đề; sao lưu/khôi phục tiến độ.
- PWA: cài lên màn hình chính, dùng offline.

## Chạy thử
Cần phục vụ qua HTTP (service worker không chạy với `file://`):

    python -m http.server 8000

Mở http://localhost:8000.

## Triển khai miễn phí
Đẩy thư mục này lên GitHub rồi bật **Settings → Pages** (hoặc dùng Netlify/Cloudflare Pages).

## Thêm nội dung
- Tiếng Anh: sửa `js/data-grade1.js` … `js/data-grade5.js`, `js/data-adult.js`, `js/data-it1.js` (IT cơ bản), `js/data-it2.js` (IT System), hoặc thêm chủ đề và hội thoại vào `js/data-extra.js` (hàm `add(mã cấp độ, [chủ đề], [hội thoại])`). Mỗi từ: `[tiếng Anh, nghĩa, câu ví dụ, nghĩa câu ví dụ, emoji]`
  (câu ví dụ nên chứa đúng từ đó để có dạng bài điền từ). Hội thoại: `[“A”|“B”, tiếng Anh, tiếng Việt]`.
- Toán: `js/math-g1.js` … `js/math-g5.js`. Mỗi chủ đề có hàm `gen()` trả về một câu hỏi ngẫu nhiên, dùng các hàm trợ giúp trong `js/math-util.js`. Gợi ý cách làm của từng chủ đề nằm trong `js/math-hints.js` (khoá `"lớp:mã chủ đề"`).
- Robot lập trình: các màn chơi là mảng `LEVELS` trong `js/robot.js` (bản đồ chữ, hướng, lời giải mẫu); chạy lại bộ kiểm tra để chắc chắn màn mới giải được.
- Bổ sung câu hỏi cho Tiếng Việt, Tự nhiên và Xã hội, Khoa học, Lịch sử và Địa lí, Tin học: thêm tệp `js/ext-<môn>-g<lớp>.js` gọi `EXT.items(môn, lớp, mã chủ đề, [câu...])`, `EXT.passages` (bài đọc), `EXT.prompts` (đề viết); khai báo thẻ `<script>` trong `index.html` và tên tệp trong `sw.js`. Câu trắc nghiệm: `{ q, choices, a, explain }`; câu gõ đáp án: `{ q, answer, alts, explain }`.
- Tranh kể chuyện: `STORIES` trong `js/vi-story.js`. Câu đố dân gian: `js/folk-data.js`.
- Khi đổi tệp, tăng `CACHE` trong `sw.js` để máy đã cài nhận bản mới.
- Tiếng Việt: `js/vi-g1.js` … `js/vi-g5.js`. Chủ đề dạng `quiz` (câu hỏi), `read` (bài đọc hiểu) hoặc `write` (tập làm văn).
- Tự nhiên và Xã hội, Khoa học, Lịch sử và Địa lí, Tin học: `js/qb-<môn>-g<lớp>.js` (cùng định dạng `quiz`/`read` như Tiếng Việt).
- Bảo mật: `index.html` có Content-Security-Policy (chỉ chạy script cùng nguồn, chặn kết nối ra ngoài, không cho `eval`); PDF được mở với `isEvalSupported: false`; service worker chỉ phục vụ tệp của ứng dụng (xem `sw.js`). Khi nâng cấp pdf.js hãy kiểm tra lại CVE; không nên đặt thêm trang web khác trên cùng origin `*.github.io` vì chung localStorage.
- Tính năng: `js/quest.js` (thử thách, sổ lỗi sai, đề kiểm tra), `js/games.js` (cửu chương, tập viết, chính tả), `js/fun.js` (bóng bay, lật thẻ, xếp chữ, màn hình Trò chơi), `js/chess-engine.js` + `js/chess-ui.js` (cờ vua), `js/blocks.js` (xếp hình), `js/social.js` (phụ huynh, cửa hàng, xếp hạng, chuyển dữ liệu), `js/homework.js` + `js/homework-parse.js` (Bài của cô: đọc PDF/Word/ảnh, tách câu hỏi, làm bài; thư viện đọc tệp nằm ở `vendor/`: pdf.js, mammoth, tesseract.js và dữ liệu tiếng Việt/Anh, mỗi thư viện có tệp LICENSE), `js/guide.js` (hướng dẫn cho phụ huynh, sửa nội dung tại mảng SECTIONS).

Khi đổi file, tăng `CACHE` trong `sw.js` để người dùng nhận bản mới.
