# Học Tiếng Anh Vui

Ứng dụng web học tiếng Anh miễn phí, chạy hoàn toàn trên trình duyệt (HTML/CSS/JS thuần, không cần server, không thu thập dữ liệu).

## Tính năng
- 8 cấp độ: Bé lớp 1 đến lớp 5 (theo các chủ đề của chương trình tiếng Anh tiểu học), A1, A2, B1 – mỗi cấp có nhiều chủ đề và hội thoại.
- Thẻ từ vựng lặp lại ngắt quãng (Leitner), trắc nghiệm hỗn hợp (nghĩa, từ, nghe, điền từ, gõ từ), luyện nghe.
- Luyện nói với micro (Web Speech API, chấm điểm phát âm; nên dùng Chrome/Edge) và hội thoại mẫu chọn vai A/B.
- Nhiều người học trên cùng một thiết bị (ví dụ Cún, Tý): mỗi người có tiến độ riêng, không cần mật khẩu. Dữ liệu lưu trong trình duyệt, không đồng bộ giữa các thiết bị (dùng Sao lưu/Khôi phục để chuyển).
- Sao, XP, chuỗi ngày, mục tiêu hằng ngày, huy hiệu, biểu đồ 14 ngày; sao lưu/khôi phục tiến độ.
- PWA: cài lên màn hình chính, dùng offline.

## Chạy thử
Cần phục vụ qua HTTP (service worker không chạy với `file://`):

    cd English_Web
    python -m http.server 8000

Mở http://localhost:8000.

## Triển khai miễn phí
Đẩy thư mục này lên GitHub rồi bật **Settings → Pages** (hoặc dùng Netlify/Cloudflare Pages, chọn thư mục gốc là `English_Web`).

## Thêm nội dung
Sửa `js/data-grade1.js` … `js/data-grade5.js` (bé lớp 1–5) hoặc `js/data-adult.js`. Mỗi từ: `[tiếng Anh, nghĩa, câu ví dụ, nghĩa câu ví dụ, emoji]`
(câu ví dụ nên chứa đúng từ đó để có dạng bài điền từ). Hội thoại: `[“A”|“B”, tiếng Anh, tiếng Việt]`.
Khi đổi file, tăng `CACHE` trong `sw.js` để người dùng nhận bản mới.
