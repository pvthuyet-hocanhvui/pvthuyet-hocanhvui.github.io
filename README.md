# Học Vui – Tiếng Anh, Toán, Tiếng Việt

Ứng dụng web học miễn phí cho học sinh tiểu học (và người lớn học tiếng Anh), chạy hoàn toàn trên trình duyệt (HTML/CSS/JS thuần, không cần server, không thu thập dữ liệu).

## Tính năng
- Chọn lớp 1–5 rồi chọn môn: **Tiếng Anh**, **Toán**, **Tiếng Việt**, **Tự nhiên và Xã hội** (lớp 1–3), **Khoa học** và **Lịch sử và Địa lí** (lớp 4–5), **Tin học** (lớp 3–5). Mỗi môn có phần **Cơ bản** (bám chương trình GDPT 2018, bộ Kết nối tri thức với cuộc sống) và **Nâng cao**. Người lớn có thêm A1, A2, B1 cho tiếng Anh.
- Tiếng Anh: thẻ từ vựng lặp lại ngắt quãng (Leitner), trắc nghiệm hỗn hợp, luyện nghe, luyện nói với micro (Web Speech API, chấm điểm phát âm) và hội thoại mẫu chọn vai A/B.
- Toán: đề sinh ngẫu nhiên theo từng chủ đề nên không bao giờ hết bài; trắc nghiệm hoặc gõ đáp án, có lời giải sau mỗi câu.
- Tiếng Việt: chính tả, từ và câu, đọc hiểu (có nghe đọc), tập làm văn có gợi ý, dàn ý và bài mẫu.
- **Trò chơi** (tab riêng): cờ vua (đấu với máy 3 mức, có gợi ý và đi lại), xếp hình kiểu Tetris, bóng bay toán học, lật thẻ ghi nhớ, xếp chữ cái, bảng cửu chương tính nhanh, tập viết chữ và số bằng ngón tay, nghe viết chính tả (tiếng Việt và tiếng Anh).
- **Luyện thêm**: thử thách hằng ngày (5 câu nhiều môn, thưởng sao), sổ tay lỗi sai (nhắc ôn theo lịch), đề kiểm tra có bấm giờ (học kì 1, học kì 2, cả năm), cửa hàng, bảng xếp hạng, khu vực phụ huynh.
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
- Tiếng Anh: sửa `js/data-grade1.js` … `js/data-grade5.js` hoặc `js/data-adult.js`. Mỗi từ: `[tiếng Anh, nghĩa, câu ví dụ, nghĩa câu ví dụ, emoji]`
  (câu ví dụ nên chứa đúng từ đó để có dạng bài điền từ). Hội thoại: `[“A”|“B”, tiếng Anh, tiếng Việt]`.
- Toán: `js/math-g1.js` … `js/math-g5.js`. Mỗi chủ đề có hàm `gen()` trả về một câu hỏi ngẫu nhiên, dùng các hàm trợ giúp trong `js/math-util.js`.
- Tiếng Việt: `js/vi-g1.js` … `js/vi-g5.js`. Chủ đề dạng `quiz` (câu hỏi), `read` (bài đọc hiểu) hoặc `write` (tập làm văn).
- Tự nhiên và Xã hội, Khoa học, Lịch sử và Địa lí, Tin học: `js/qb-<môn>-g<lớp>.js` (cùng định dạng `quiz`/`read` như Tiếng Việt).
- Tính năng: `js/quest.js` (thử thách, sổ lỗi sai, đề kiểm tra), `js/games.js` (cửu chương, tập viết, chính tả), `js/fun.js` (bóng bay, lật thẻ, xếp chữ, màn hình Trò chơi), `js/chess-engine.js` + `js/chess-ui.js` (cờ vua), `js/blocks.js` (xếp hình), `js/social.js` (phụ huynh, cửa hàng, xếp hạng, chuyển dữ liệu).

Khi đổi file, tăng `CACHE` trong `sw.js` để người dùng nhận bản mới.
