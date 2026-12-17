# Japanese App — Học Tiếng Nhật JLPT N3 (100% Offline)

Ứng dụng web (PWA) học tiếng Nhật theo giáo trình **Mimi Kara Oboeru Goi N3**, hoạt động **100% không cần mạng (Offline)** — không phụ thuộc CDN, không cần backend, lưu toàn bộ tiến độ học trực tiếp trên máy (`localStorage`).

## Tính năng chính

1. **📘 Bài học & Từ vựng (Unit 05: 411 ~ 510)**
   - Đầy đủ **100 động từ cốt lõi** Unit 05 (Tự động từ `〈自〉`, Tha động từ `〈他〉`, trợ từ `ガ / ヲ`).
   - **Dịch nghĩa chữ Hán (Âm Hán Việt + giải nghĩa từng chữ Hán)** cho từng từ vựng.
   - Ghi chú từ đồng nghĩa (`類`), trái nghĩa (`対`), từ ghép (`合`), danh từ liên quan (`名`).
   - **Chế độ Flashcard** lật thẻ ôn tập nhanh, đánh dấu đã thuộc / đánh dấu sao ôn kỹ, hỗ trợ phát âm tiếng Nhật (TTS offline của hệ điều hành).
2. **💬 Toàn bộ ví dụ (Furigana + Tiếng Việt)**
   - Tổng hợp toàn bộ hơn 230 câu ví dụ trong sách với **Hiragana (Furigana) hiển thị ngay trên chữ Hán** (`<ruby>`).
   - Có nút **Bật/Tắt Furigana** và **Ẩn/Hiện nghĩa tiếng Việt** để tự luyện đọc hiểu.
3. **📝 Luyện tập chuẩn Form JLPT N3**
   - **Đề chuẩn Form của thầy (411 ~ 440)**: 30 câu đúng định dạng đề thầy giao (điền từ tự/tha động từ, phân biệt chữ Hán đồng âm `変える/換える/代える/替える`, đồng nghĩa, cách dùng từ).
   - Đầy đủ **5 dạng Mondai JLPT N3**:
     - `問題1: 漢字読み` (Cách đọc Kanji)
     - `問題2: 表記` (Chọn chữ Hán đúng)
     - `問題3: 文脈規定` (Điền từ vào chỗ trống)
     - `問題4: 言い換え類義` (Từ đồng nghĩa / gần nghĩa)
     - `問題5: 用法` (Cách dùng từ)
   - Hỗ trợ **2 chế độ**: Luyện tập (chấm & giải thích ngay từng câu) và Thi thử (làm hết rồi nộp như Google Form).
   - Tự động lưu **các câu làm sai** để ôn tập riêng.

## Cách sử dụng 100% Offline

- **Cách 1 (Đơn giản nhất):** Clone/tải repo về máy và mở trực tiếp file `index.html` bằng bất kỳ trình duyệt nào (Chrome, Edge, Safari, Firefox) — hoạt động đầy đủ 100% ngay cả khi tắt Wi-Fi!
- **Cách 2 (Cài thành App PWA trên điện thoại / máy tính):** Bật GitHub Pages cho repository này, mở trang web 1 lần rồi chọn **Install App / Add to Home Screen**. Service Worker (`sw.js`) sẽ tự động lưu toàn bộ dữ liệu để dùng offline hoàn toàn về sau.

## Cấu trúc thư mục (Dễ dàng thêm các bài học khác)

```text
Japanese-App/
├── index.html            # Giao diện chính
├── styles.css            # Giao diện Sáng/Tối & định dạng Furigana
├── app.js                # Logic bài học, flashcard, ví dụ, luyện tập JLPT N3
├── manifest.json         # Cấu hình PWA
├── sw.js                 # Service Worker cache 100% offline
├── icon.svg              # Biểu tượng ứng dụng
└── data/
    ├── registry.js       # Danh sách các bài học (thêm bài mới tại đây)
    ├── unit05_part1.js   # Từ vựng & ví dụ 411 ~ 460
    ├── unit05_part2.js   # Từ vựng & ví dụ 461 ~ 510
    └── unit05_quiz.js    # Ngân hàng đề luyện tập JLPT N3 (Unit 05)
```

### Cách thêm bài học mới vào repo sau này
1. Tạo các file dữ liệu mới trong `data/` (ví dụ `data/unit06.js`, `data/unit06_quiz.js`) theo đúng cấu trúc của `unit05_part1.js` và `unit05_quiz.js`.
2. Nhúng thẻ `<script src="./data/unit06.js"></script>` vào `index.html`.
3. Đăng ký bài học mới vào mảng `window.JP_LESSONS` trong `data/registry.js` và thêm tên file vào danh sách `ASSETS` trong `sw.js`.
