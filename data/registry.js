// Danh sách tổng hợp các bài học trong Japanese App (100% Offline)
// Để thêm bài học mới sau này:
// 1. Tạo file data/unitXX.js và data/unitXX_quiz.js
// 2. Nhúng <script src="./data/unitXX.js"></script> vào index.html
// 3. Thêm bài học vào mảng window.JP_LESSONS bên dưới và thêm file vào sw.js

const BUNPOU_ALL = [
  ...(window.BUNPOU_PART1 || []),
  ...(window.BUNPOU_PART2 || []),
  ...(window.BUNPOU_PART3 || [])
];

const BUNPOU_QUIZ_ALL = [
  ...(window.BUNPOU_TEACHER_QUIZ || []),
  ...(window.BUNPOU_QUIZ1 || []),
  ...(window.BUNPOU_QUIZ2 || []),
  ...(window.BUNPOU_QUIZ3 || [])
];

const SOMATOME_KANJI_ALL = [
  ...(window.SOMATOME_KANJI_PART1 || []),
  ...(window.SOMATOME_KANJI_PART2 || []),
  ...(window.SOMATOME_KANJI_PART3 || [])
];

const SOMATOME_KANJI_QUIZ_ALL = [
  ...(window.SOMATOME_KANJI_QUIZ1 || []),
  ...(window.SOMATOME_KANJI_QUIZ2 || []),
  ...(window.SOMATOME_KANJI_QUIZ3 || [])
];

const UNIT01_ALL_VOCAB = [
  ...(window.UNIT01_PART1 || []),
  ...(window.UNIT01_PART2 || [])
];

const UNIT01_ALL_QUIZ = [
  ...(window.UNIT01_QUIZ1 || []),
  ...(window.UNIT01_QUIZ2 || [])
];

const UNIT02_ALL_VOCAB = [
  ...(window.UNIT02A_VOCAB || []),
  ...(window.UNIT02B_VOCAB || [])
];

const UNIT02_ALL_QUIZ = [
  ...(window.UNIT02A_QUIZ || []),
  ...(window.UNIT02B_QUIZ || [])
];

const UNIT04_ALL_VOCAB = [
  ...(window.UNIT04_PART1 || []),
  ...(window.UNIT04_PART2 || [])
];

const UNIT05_ALL_VOCAB = [
  ...(window.UNIT05_PART1 || []),
  ...(window.UNIT05_PART2 || [])
];

const UNIT05_ALL_QUIZ = [
  ...(window.UNIT05_QUIZ || []),
  ...(window.UNIT05_QUIZ_EXTRA || [])
];

const ALL_1_510_VOCAB = [
  ...UNIT01_ALL_VOCAB,
  ...UNIT02_ALL_VOCAB,
  ...(window.MATOME_221_258_VOCAB || []),
  ...(window.UNIT03_VOCAB || []),
  ...UNIT04_ALL_VOCAB,
  ...UNIT05_ALL_VOCAB
];

const ALL_1_510_QUIZ = [
  ...UNIT01_ALL_QUIZ,
  ...UNIT02_ALL_QUIZ,
  ...(window.MATOME_221_258_QUIZ || []),
  ...(window.UNIT03_QUIZ || []),
  ...(window.UNIT04_QUIZ || []),
  ...UNIT05_ALL_QUIZ
];

window.JP_LESSONS = [
  {
    id: "mimi-n3-all-1-510",
    level: "N3",
    book: "Mimi Kara Oboeru Goi N3",
    title: "Mimi Kara Goi — Trọn bộ (1 ~ 510)",
    shortTitle: "Mimi Goi: 1~510 (510 từ)",
    description: "Toàn bộ 510 từ vựng từ Unit 01 đến Unit 05, 1.166 ví dụ Furigana và 730 câu luyện tập JLPT N3.",
    ranges: [
      { id: "all", label: "Tất cả (1~510)", min: 1, max: 510 },
      { id: "1-120", label: "Unit 01: Danh từ A (1~120)", min: 1, max: 120 },
      { id: "121-220", label: "Unit 02: Động từ A (121~220)", min: 121, max: 220 },
      { id: "221-258", label: "Danh từ liên dụng (221~258)", min: 221, max: 258 },
      { id: "259-310", label: "Unit 03: Tính từ A (259~310)", min: 259, max: 310 },
      { id: "311-410", label: "Unit 04: Danh từ B (311~410)", min: 311, max: 410 },
      { id: "411-440", label: "Unit 05: 411~440 (Form thầy)", min: 411, max: 440 },
      { id: "411-510", label: "Unit 05: Động từ B (411~510)", min: 411, max: 510 }
    ],
    vocab: ALL_1_510_VOCAB,
    quiz: ALL_1_510_QUIZ
  },
  {
    id: "somatome-n3-kanji-1-250",
    storagePrefix: "kanji:",
    isKanji: true,
    level: "N3",
    book: "Nihongo Somatome N3 Kanji",
    title: "Somatome N3 Kanji — Chữ Hán 1 ~ 250 (On / Kun / Ngoại lệ)",
    shortTitle: "Somatome Kanji: 1~250 (250 chữ)",
    description: "Toàn bộ 250 chữ Hán Somatome N3 tách rõ Âm On + từ liên quan, Âm Kun + từ liên quan, Ngoại lệ đọc đặc biệt và 323 câu luyện tập chuẩn Form thi JLPT N3 Kanji (漢字読み & 表記).",
    ranges: [
      { id: "all", label: "Tất cả (1~250)", min: 1, max: 250 },
      { id: "1-50", label: "Chữ Hán 1~50 (Tuần 1)", min: 1, max: 50 },
      { id: "51-100", label: "Chữ Hán 51~100 (Tuần 1-2)", min: 51, max: 100 },
      { id: "101-150", label: "Chữ Hán 101~150 (Tuần 2-3)", min: 101, max: 150 },
      { id: "151-200", label: "Chữ Hán 151~200 (Tuần 3-4)", min: 151, max: 200 },
      { id: "201-250", label: "Chữ Hán 201~250 (Tuần 4-5)", min: 201, max: 250 }
    ],
    vocab: SOMATOME_KANJI_ALL,
    quiz: SOMATOME_KANJI_QUIZ_ALL
  },
  {
    id: "mimi-n3-bunpou-1-50",
    storagePrefix: "bunpou:",
    isGrammar: true,
    level: "N3",
    book: "Mimi Kara Oboeru Bunpou N3",
    title: "Mimi Kara Ngữ pháp — 50 mẫu đầu (1 ~ 50)",
    shortTitle: "Mimi Ngữ pháp: 1~50 (50 mẫu)",
    description: "50 mẫu ngữ pháp đầu tiên trong sách Mimi Kara Oboeru Bunpou N3 (Unit 01 ~ Unit 05) kèm cách kết nối (接続), 285 ví dụ Furigana và 182 câu luyện tập JLPT N3.",
    ranges: [
      { id: "all", label: "Tất cả (1~50)", min: 1, max: 50 },
      { id: "1-8", label: "Unit 01 (Mẫu 1~8)", min: 1, max: 8 },
      { id: "9-15", label: "Unit 02 (Mẫu 9~15)", min: 9, max: 15 },
      { id: "16-28", label: "Unit 03 (Mẫu 16~28)", min: 16, max: 28 },
      { id: "29-38", label: "Unit 04 (Mẫu 29~38)", min: 29, max: 38 },
      { id: "39-50", label: "Unit 05 (Mẫu 39~50)", min: 39, max: 50 }
    ],
    vocab: BUNPOU_ALL,
    quiz: BUNPOU_QUIZ_ALL
  },
  {
    id: "mimi-n3-unit01",
    level: "N3",
    book: "Mimi Kara Oboeru Goi N3",
    title: "Unit 01 — Danh từ A (1 ~ 120)",
    shortTitle: "Unit 01: 1~120 (Danh từ A)",
    description: "120 danh từ cốt lõi Unit 01 Mimi Kara Oboeru N3 kèm toàn bộ ví dụ Furigana và 160 câu luyện tập JLPT N3.",
    ranges: [
      { id: "all", label: "Tất cả (1~120)", min: 1, max: 120 },
      { id: "1-60", label: "1~60 (Phần 1)", min: 1, max: 60 },
      { id: "61-120", label: "61~120 (Phần 2)", min: 61, max: 120 }
    ],
    vocab: UNIT01_ALL_VOCAB,
    quiz: UNIT01_ALL_QUIZ
  },
  {
    id: "mimi-n3-unit02",
    level: "N3",
    book: "Mimi Kara Oboeru Goi N3",
    title: "Unit 02 — Động từ A (121 ~ 220)",
    shortTitle: "Unit 02: 121~220 (Động từ A)",
    description: "100 động từ cốt lõi Unit 02 Mimi Kara Oboeru N3 kèm toàn bộ ví dụ Furigana và 140 câu luyện tập JLPT N3.",
    ranges: [
      { id: "all", label: "Tất cả (121~220)", min: 121, max: 220 },
      { id: "121-170", label: "121~170 (Phần 1)", min: 121, max: 170 },
      { id: "171-220", label: "171~220 (Phần 2)", min: 171, max: 220 }
    ],
    vocab: UNIT02_ALL_VOCAB,
    quiz: UNIT02_ALL_QUIZ
  },
  {
    id: "mimi-n3-matome-221-258",
    level: "N3",
    book: "Mimi Kara Oboeru Goi N3",
    title: "Tổng hợp — Danh từ liên dụng (221 ~ 258)",
    shortTitle: "Danh từ hay dùng: 221~258",
    description: "38 danh từ liên dụng (連用名詞) biến đổi từ động từ cực hay gặp trong đề JLPT N3.",
    ranges: [
      { id: "all", label: "Tất cả (221~258)", min: 221, max: 258 },
      { id: "221-240", label: "221~240", min: 221, max: 240 },
      { id: "241-258", label: "241~258", min: 241, max: 258 }
    ],
    vocab: window.MATOME_221_258_VOCAB || [],
    quiz: window.MATOME_221_258_QUIZ || []
  },
  {
    id: "mimi-n3-unit03",
    level: "N3",
    book: "Mimi Kara Oboeru Goi N3",
    title: "Unit 03 — Tính từ A & Tổng hợp (259 ~ 310)",
    shortTitle: "Unit 03: 259~310 (Tính từ A)",
    description: "40 tính từ cốt lõi (259~298) + 12 động từ biến đổi từ tính từ đuôi い (299~310) kèm 76 câu hỏi JLPT N3.",
    ranges: [
      { id: "all", label: "Tất cả (259~310)", min: 259, max: 310 },
      { id: "259-298", label: "259~298 (Tính từ A)", min: 259, max: 298 },
      { id: "299-310", label: "299~310 (イ形+まる/める)", min: 299, max: 310 }
    ],
    vocab: window.UNIT03_VOCAB || [],
    quiz: window.UNIT03_QUIZ || []
  },
  {
    id: "mimi-n3-unit04",
    level: "N3",
    book: "Mimi Kara Oboeru Goi N3",
    title: "Unit 04 — Danh từ B (311 ~ 410)",
    shortTitle: "Unit 04: 311~410 (Danh từ B)",
    description: "100 danh từ & danh động từ Suru quan trọng JLPT N3 kèm toàn bộ ví dụ và 125 câu hỏi JLPT N3.",
    ranges: [
      { id: "all", label: "Tất cả (311~410)", min: 311, max: 410 },
      { id: "311-360", label: "311~360 (Bài 4 - P1)", min: 311, max: 360 },
      { id: "361-410", label: "361~410 (Bài 4 - P2)", min: 361, max: 410 }
    ],
    vocab: UNIT04_ALL_VOCAB,
    quiz: window.UNIT04_QUIZ || []
  },
  {
    id: "mimi-n3-unit05",
    level: "N3",
    book: "Mimi Kara Oboeru Goi N3",
    title: "Unit 05 — Động từ B (411 ~ 510)",
    shortTitle: "Unit 05: 411~510 (Động từ B)",
    description: "100 động từ cốt lõi JLPT N3 (Tự/Tha động từ, phân biệt chữ Hán) kèm 181 câu luyện tập JLPT N3.",
    ranges: [
      { id: "all", label: "Tất cả (411~510)", min: 411, max: 510 },
      { id: "411-440", label: "411~440 (Form thầy)", min: 411, max: 440 },
      { id: "441-460", label: "441~460 (Bài 5 - P1)", min: 441, max: 460 },
      { id: "461-485", label: "461~485 (Bài 5 - P2)", min: 461, max: 485 },
      { id: "486-510", label: "486~510 (Bài 5 - P2)", min: 486, max: 510 }
    ],
    vocab: UNIT05_ALL_VOCAB,
    quiz: UNIT05_ALL_QUIZ
  }
];
