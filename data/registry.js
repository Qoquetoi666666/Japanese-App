// Danh sách tổng hợp các bài học trong Japanese App
// Để thêm bài học mới sau này:
// 1. Tạo file data/unitXX.js và data/unitXX_quiz.js
// 2. Nhúng <script src="data/unitXX.js"></script> vào index.html
// 3. Thêm bài học vào mảng window.JP_LESSONS bên dưới và thêm file vào sw.js

window.JP_LESSONS = [
  {
    id: "mimi-n3-unit05",
    level: "N3",
    book: "Mimi Kara Oboeru Goi N3",
    title: "Unit 05 — Động từ B (411 ~ 510)",
    shortTitle: "Unit 05: 411~510",
    description: "100 động từ cốt lõi JLPT N3 (Tự động từ / Tha động từ, phân biệt chữ Hán & cách dùng) kèm toàn bộ ví dụ và ngân hàng đề chuẩn form JLPT N3.",
    ranges: [
      { id: "all", label: "Tất cả (411~510)", min: 411, max: 510 },
      { id: "411-440", label: "411~440 (Form thầy)", min: 411, max: 440 },
      { id: "441-460", label: "441~460 (Bài 5 - P1)", min: 441, max: 460 },
      { id: "461-485", label: "461~485 (Bài 5 - P2)", min: 461, max: 485 },
      { id: "486-510", label: "486~510 (Bài 5 - P2)", min: 486, max: 510 }
    ],
    vocab: [
      ...(window.UNIT05_PART1 || []),
      ...(window.UNIT05_PART2 || [])
    ],
    quiz: window.UNIT05_QUIZ || []
  }
];
