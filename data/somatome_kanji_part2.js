// Nihongo So-matome N3 Kanji - Phần 2 (Kanji 101 ~ 175)
// Tuần 2 (Ngày 6 & Quiz ②) • Tuần 3 (Ngày 1–6 & Quiz ③) • Tuần 4 (Ngày 1: 171–175)
// Phân loại rõ âm On (onReading / onWords), âm Kun (kunReading / kunWords) và ngoại lệ (exceptions)

window.SOMATOME_KANJI_PART2 = [
  // =========================================================================
  // Tuần 2 • Ngày 6: 困ったときは (Khi gặp khó khăn). Cũng xuất hiện trong 消防 (しょうぼう: cứu hỏa).
  // =========================================================================
  {
    id: 101,
    kanji: "防",
    kana: "ボウ・ふせ-ぐ",
    particle: "7画",
    type: "漢字",
    hanViet: "PHÒNG",
    kanjiDetail: "防 (PHÒNG): phòng chống, phòng ngừa, ngăn chặn",
    onReading: "ボウ",
    onWords: [
      { word: "予防", reading: "よぼう", meaning: "phòng ngừa, dự phòng" }
    ],
    kunReading: "ふせ-ぐ",
    kunWords: [
      { word: "防ぐ", reading: "ふせぐ", meaning: "phòng tránh, ngăn chặn" }
    ],
    exceptions: [],
    meaning: "予防 (よぼう: phòng ngừa, dự phòng) • 防ぐ (ふせぐ: phòng tránh, ngăn chặn)",
    notes: "Tuần 2 • Ngày 6: 困ったときは (Khi gặp khó khăn). Cũng xuất hiện trong 消防 (しょうぼう: cứu hỏa).",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Ngày 6: 困ったときは. Ở Nhật, số gọi xe cứu thương và cứu hỏa là 119番.
  // =========================================================================
  {
    id: 102,
    kanji: "救",
    kana: "キュウ・すく-う",
    particle: "11画",
    type: "漢字",
    hanViet: "CỨU",
    kanjiDetail: "救 (CỨU): cứu giúp, cứu chữa, giải cứu",
    onReading: "キュウ",
    onWords: [
      { word: "救急車", reading: "きゅうきゅうしゃ", meaning: "xe cứu thương" }
    ],
    kunReading: "すく-う",
    kunWords: [
      { word: "救う", reading: "すくう", meaning: "cứu giúp, cứu sống" }
    ],
    exceptions: [],
    meaning: "救急車 (きゅうきゅうしゃ: xe cứu thương) • 救う (すくう: cứu giúp, cứu sống)",
    notes: "Tuần 2 • Ngày 6: 困ったときは. Ở Nhật, số gọi xe cứu thương và cứu hỏa là 119番.",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Ngày 6: 困ったときは. Ở Nhật, số gọi cảnh sát là 110番.
  // =========================================================================
  {
    id: 103,
    kanji: "警",
    kana: "ケイ",
    particle: "19画",
    type: "漢字",
    hanViet: "CẢNH",
    kanjiDetail: "警 (CẢNH): cảnh giác, cảnh báo, cảnh sát",
    onReading: "ケイ",
    onWords: [
      { word: "警官", reading: "けいかん", meaning: "cảnh sát viên" },
      { word: "警察", reading: "けいさつ", meaning: "cảnh sát" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "警官 (けいかん: cảnh sát viên) • 警察 (けいさつ: cảnh sát)",
    notes: "Tuần 2 • Ngày 6: 困ったときは. Ở Nhật, số gọi cảnh sát là 110番.",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Ngày 6: 困ったときは. Kết hợp với 警 tạo thành 警察 (けいさつ).
  // =========================================================================
  {
    id: 104,
    kanji: "察",
    kana: "サツ",
    particle: "14画",
    type: "漢字",
    hanViet: "SÁT",
    kanjiDetail: "察 (SÁT): quan sát, xem xét, điều tra",
    onReading: "サツ",
    onWords: [
      { word: "警察", reading: "けいさつ", meaning: "cảnh sát" },
      { word: "警察署", reading: "けいさつしょ", meaning: "đồn cảnh sát, sở cảnh sát" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "警察 (けいさつ: cảnh sát) • 警察署 (けいさつしょ: đồn cảnh sát, sở cảnh sát)",
    notes: "Tuần 2 • Ngày 6: 困ったときは. Kết hợp với 警 tạo thành 警察 (けいさつ).",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Ngày 6: 困ったときは. Phân biệt 事故 (tai nạn) và 事件 (vụ án, sự kiện).
  // =========================================================================
  {
    id: 105,
    kanji: "故",
    kana: "コ・ゆえ",
    particle: "9画",
    type: "漢字",
    hanViet: "CỐ",
    kanjiDetail: "故 (CỐ): sự cố, nguyên cớ, cũ / đã khuất",
    onReading: "コ",
    onWords: [
      { word: "事故", reading: "じこ", meaning: "tai nạn" },
      { word: "故障", reading: "こしょう", meaning: "hỏng hóc, trục trặc" },
      { word: "故○○", reading: "こ○○", meaning: "cố ông/bà ○○" }
    ],
    kunReading: "ゆえ",
    kunWords: [
      { word: "故に", reading: "ゆえに", meaning: "vì vậy, do đó" }
    ],
    exceptions: [
      { word: "何故", reading: "なぜ", meaning: "tại sao" }
    ],
    meaning: "事故 (じこ: tai nạn) • 故障 (こしょう: hỏng hóc, trục trặc) • 故○○ (こ○○: cố ông/bà ○○) • 故に (ゆえに: vì vậy, do đó) • 何故 (なぜ: tại sao)",
    notes: "Tuần 2 • Ngày 6: 困ったときは. Phân biệt 事故 (tai nạn) và 事件 (vụ án, sự kiện).",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Ngày 6: 困ったときは. Lưu ý cách đọc đặc biệt: 手伝う (てつだう).
  // =========================================================================
  {
    id: 106,
    kanji: "伝",
    kana: "デン・つた-える・つた-わる",
    particle: "6画",
    type: "漢字",
    hanViet: "TRUYỀN",
    kanjiDetail: "伝 (TRUYỀN): truyền đạt, nhắn nhủ, lưu truyền",
    onReading: "デン",
    onWords: [
      { word: "伝言", reading: "でんごん", meaning: "lời nhắn" }
    ],
    kunReading: "つた-える・つた-わる",
    kunWords: [
      { word: "伝える", reading: "つたえる", meaning: "truyền đạt, nhắn lại" },
      { word: "伝わる", reading: "つたわる", meaning: "được truyền đạt, lan truyền" }
    ],
    exceptions: [
      { word: "手伝う", reading: "てつだう", meaning: "giúp đỡ" }
    ],
    meaning: "伝言 (でんごん: lời nhắn) • 伝える (つたえる: truyền đạt, nhắn lại) • 伝わる (つたわる: được truyền đạt, lan truyền) • 手伝う (てつだう: giúp đỡ)",
    notes: "Tuần 2 • Ngày 6: 困ったときは. Lưu ý cách đọc đặc biệt: 手伝う (てつだう).",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Quiz ②: 同じものを入れよう. Bộ 黃 (vàng) cũng nằm trong chữ 横 (おう: ngang).
  // =========================================================================
  {
    id: 107,
    kanji: "黄",
    kana: "コウ・オウ・き",
    particle: "11画",
    type: "漢字",
    hanViet: "HOÀNG",
    kanjiDetail: "黄 (HOÀNG): màu vàng",
    onReading: "コウ・オウ",
    onWords: [
      { word: "黄砂", reading: "こうさ", meaning: "bão cát vàng" },
      { word: "黄金", reading: "おうごん", meaning: "vàng ròng, hoàng kim" }
    ],
    kunReading: "き",
    kunWords: [
      { word: "黄色", reading: "きいろ", meaning: "màu vàng" },
      { word: "黄色い", reading: "きいろい", meaning: "có màu vàng" }
    ],
    exceptions: [
      { word: "黄昏", reading: "たそがれ", meaning: "hoàng hôn" }
    ],
    meaning: "黄砂 (こうさ: bão cát vàng) • 黄金 (おうごん: vàng ròng, hoàng kim) • 黄色 (きいろ: màu vàng) • 黄色い (きいろい: có màu vàng) • 黄昏 (たそがれ: hoàng hôn)",
    notes: "Tuần 2 • Quiz ②: 同じものを入れよう. Bộ 黃 (vàng) cũng nằm trong chữ 横 (おう: ngang).",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Quiz ②: 同じものを入れよう. Gồm bộ 糸 (sợi tơ) + 会.
  // =========================================================================
  {
    id: 108,
    kanji: "絵",
    kana: "カイ・エ",
    particle: "12画",
    type: "漢字",
    hanViet: "HỘI",
    kanjiDetail: "絵 (HỘI): hội họa, bức tranh, vẽ",
    onReading: "カイ・エ",
    onWords: [
      { word: "絵画", reading: "かいが", meaning: "hội họa, tranh vẽ" },
      { word: "絵", reading: "え", meaning: "bức tranh" },
      { word: "絵本", reading: "えほん", meaning: "sách tranh" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "絵画 (かいが: hội họa, tranh vẽ) • 絵 (え: bức tranh) • 絵本 (えほん: sách tranh)",
    notes: "Tuần 2 • Quiz ②: 同じものを入れよう. Gồm bộ 糸 (sợi tơ) + 会.",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Quiz ②: 同じものを入れよう. Gồm bộ 糸 (sợi tơ) + 且.
  // =========================================================================
  {
    id: 109,
    kanji: "組",
    kana: "ソ・くみ・く-む",
    particle: "11画",
    type: "漢字",
    hanViet: "TỔ",
    kanjiDetail: "組 (TỔ): tổ, nhóm, kết hợp, lắp ráp",
    onReading: "ソ",
    onWords: [
      { word: "組織", reading: "そしき", meaning: "tổ chức" }
    ],
    kunReading: "くみ・く-む",
    kunWords: [
      { word: "～組", reading: "～くみ", meaning: "đôi/cặp/nhóm" },
      { word: "番組", reading: "ばんぐみ", meaning: "chương trình TV" },
      { word: "組む", reading: "くむ", meaning: "lập nhóm, phối hợp" },
      { word: "組み立てる", reading: "くみたてる", meaning: "lắp ráp" }
    ],
    exceptions: [],
    meaning: "組織 (そしき: tổ chức) • ～組 (～くみ: đôi/cặp/nhóm) • 番組 (ばんぐみ: chương trình TV) • 組む (くむ: lập nhóm, phối hợp) • 組み立てる (くみたてる: lắp ráp)",
    notes: "Tuần 2 • Quiz ②: 同じものを入れよう. Gồm bộ 糸 (sợi tơ) + 且.",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Quiz ②: 同じものを入れよう. Cũng là thành phần trong chữ 速 (ソク: nhanh).
  // =========================================================================
  {
    id: 110,
    kanji: "束",
    kana: "ソク・たば",
    particle: "7画",
    type: "漢字",
    hanViet: "THÚC",
    kanjiDetail: "束 (THÚC): bó lại, ràng buộc, ước hẹn",
    onReading: "ソク",
    onWords: [
      { word: "約束", reading: "やくそく", meaning: "lời hứa, cuộc hẹn" }
    ],
    kunReading: "たば",
    kunWords: [
      { word: "～束", reading: "～たば", meaning: "bó" },
      { word: "花束", reading: "はなたば", meaning: "bó hoa" }
    ],
    exceptions: [],
    meaning: "約束 (やくそく: lời hứa, cuộc hẹn) • ～束 (～たば: bó) • 花束 (はなたば: bó hoa)",
    notes: "Tuần 2 • Quiz ②: 同じものを入れよう. Cũng là thành phần trong chữ 速 (ソク: nhanh).",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Quiz ②: 同じものを入れよう. Gồm bộ 扌 (tay) + 受 (nhận).
  // =========================================================================
  {
    id: 111,
    kanji: "授",
    kana: "ジュ・さず-ける・さず-かる",
    particle: "11画",
    type: "漢字",
    hanViet: "THỤ",
    kanjiDetail: "授 (THỤ): trao cho, truyền dạy, giảng dạy",
    onReading: "ジュ",
    onWords: [
      { word: "授業", reading: "じゅぎょう", meaning: "giờ học, tiết học" },
      { word: "教授", reading: "きょうじゅ", meaning: "giáo sư" }
    ],
    kunReading: "さず-ける・さず-かる",
    kunWords: [
      { word: "授ける", reading: "さずける", meaning: "trao tặng, truyền dạy" },
      { word: "授かる", reading: "さずかる", meaning: "được ban cho, nhận được" }
    ],
    exceptions: [],
    meaning: "授業 (じゅぎょう: giờ học, tiết học) • 教授 (きょうじゅ: giáo sư) • 授ける (さずける: trao tặng, truyền dạy) • 授かる (さずかる: được ban cho, nhận được)",
    notes: "Tuần 2 • Quiz ②: 同じものを入れよう. Gồm bộ 扌 (tay) + 受 (nhận).",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Quiz ②: 同じものを入れよう. Gồm bộ 氵 (nước) + 度.
  // =========================================================================
  {
    id: 112,
    kanji: "渡",
    kana: "ト・わた-る・わた-す",
    particle: "12画",
    type: "漢字",
    hanViet: "ĐỘ",
    kanjiDetail: "渡 (ĐỘ): vượt qua, băng qua, trao tay",
    onReading: "ト",
    onWords: [
      { word: "渡航", reading: "とこう", meaning: "đi ra nước ngoài, xuất ngoại" }
    ],
    kunReading: "わた-る・わた-す",
    kunWords: [
      { word: "渡る", reading: "わたる", meaning: "băng qua, đi qua" },
      { word: "渡す", reading: "わたす", meaning: "trao cho, đưa cho" }
    ],
    exceptions: [],
    meaning: "渡航 (とこう: đi ra nước ngoài, xuất ngoại) • 渡る (わたる: băng qua, đi qua) • 渡す (わたす: trao cho, đưa cho)",
    notes: "Tuần 2 • Quiz ②: 同じものを入れよう. Gồm bộ 氵 (nước) + 度.",
    examples: []
  },
  // =========================================================================
  // Tuần 2 • Quiz ②: 同じものを入れよう. Chú ý thành phần 日 (mặt trời) ở dưới.
  // =========================================================================
  {
    id: 113,
    kanji: "昔",
    kana: "むかし",
    particle: "8画",
    type: "漢字",
    hanViet: "TÍCH",
    kanjiDetail: "昔 (TÍCH): ngày xưa, thời xưa, quá khứ",
    onReading: "",
    onWords: [],
    kunReading: "むかし",
    kunWords: [
      { word: "昔", reading: "むかし", meaning: "ngày xưa, quá khứ" }
    ],
    exceptions: [],
    meaning: "昔 (むかし: ngày xưa, quá khứ)",
    notes: "Tuần 2 • Quiz ②: 同じものを入れよう. Chú ý thành phần 日 (mặt trời) ở dưới.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 1: 要冷蔵 (ようれいぞう: cần bảo quản lạnh), 要冷凍 (ようれいとう: cần cấp đông).
  // =========================================================================
  {
    id: 114,
    kanji: "要",
    kana: "ヨウ・い-る・かなめ",
    particle: "9画",
    type: "漢字",
    hanViet: "YẾU",
    kanjiDetail: "要 (YẾU): cần thiết, thiết yếu, quan trọng",
    onReading: "ヨウ",
    onWords: [
      { word: "必要(な)", reading: "ひつよう", meaning: "cần thiết" },
      { word: "重要(な)", reading: "じゅうよう", meaning: "quan trọng" }
    ],
    kunReading: "い-る・かなめ",
    kunWords: [
      { word: "要る", reading: "いる", meaning: "cần" },
      { word: "要", reading: "かなめ", meaning: "điểm mấu chốt, trọng tâm" }
    ],
    exceptions: [],
    meaning: "必要(な) (ひつよう: cần thiết) • 要る (いる: cần) • 重要(な) (じゅうよう: quan trọng) • 要 (かなめ: điểm mấu chốt, trọng tâm)",
    notes: "Tuần 3 • Ngày 1: 要冷蔵 (ようれいぞう: cần bảo quản lạnh), 要冷凍 (ようれいとう: cần cấp đông).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 1: 要冷蔵. Chú ý cặp tự/tha động từ: 冷える/冷やす (lạnh/làm lạnh) và 冷める/冷ます (nguội/làm nguội).
  // =========================================================================
  {
    id: 115,
    kanji: "冷",
    kana: "レイ・つめ-たい・ひ-やす・ひ-える・さ-める・さ-ます・ひ-や・ひ-やかす",
    particle: "7画",
    type: "漢字",
    hanViet: "LÃNH",
    kanjiDetail: "冷 (LÃNH): lạnh, làm lạnh, làm nguội",
    onReading: "レイ",
    onWords: [
      { word: "冷房", reading: "れいぼう", meaning: "máy lạnh" }
    ],
    kunReading: "つめ-たい・ひ-やす・ひ-える・さ-める・さ-ます・ひ-や・ひ-やかす",
    kunWords: [
      { word: "冷たい", reading: "つめたい", meaning: "lạnh" },
      { word: "冷やす", reading: "ひやす", meaning: "làm lạnh" },
      { word: "冷える", reading: "ひえる", meaning: "trở nên lạnh" },
      { word: "冷める", reading: "さめる", meaning: "nguội đi" },
      { word: "冷ます", reading: "さます", meaning: "làm nguội" },
      { word: "冷や汗", reading: "ひやあせ", meaning: "mồ hôi lạnh" },
      { word: "冷やかす", reading: "ひやかす", meaning: "trêu chọc, xem hàng cho vui" }
    ],
    exceptions: [],
    meaning: "冷房 (れいぼう: máy lạnh) • 冷たい (つめたい: lạnh) • 冷やす (ひやす: làm lạnh) • 冷える (ひえる: trở nên lạnh) • 冷める (さめる: nguội đi) • 冷ます (さます: làm nguội) • 冷や汗 (ひやあせ: mồ hôi lạnh) • 冷やかす (ひやかす: trêu chọc, xem hàng cho vui)",
    notes: "Tuần 3 • Ngày 1: 要冷蔵. Chú ý cặp tự/tha động từ: 冷える/冷やす (lạnh/làm lạnh) và 冷める/冷ます (nguội/làm nguội).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 1: 要冷蔵. Thường gặp trong 冷蔵庫 (tủ lạnh) và 要冷蔵 (cần bảo quản lạnh).
  // =========================================================================
  {
    id: 116,
    kanji: "蔵",
    kana: "ゾウ・くら",
    particle: "15画",
    type: "漢字",
    hanViet: "TÀNG",
    kanjiDetail: "蔵 (TÀNG): cất giữ, bảo quản, kho chứa",
    onReading: "ゾウ",
    onWords: [
      { word: "冷蔵庫", reading: "れいぞうこ", meaning: "tủ lạnh" }
    ],
    kunReading: "くら",
    kunWords: [
      { word: "蔵", reading: "くら", meaning: "nhà kho, kho chứa" }
    ],
    exceptions: [],
    meaning: "冷蔵庫 (れいぞうこ: tủ lạnh) • 蔵 (くら: nhà kho, kho chứa)",
    notes: "Tuần 3 • Ngày 1: 要冷蔵. Thường gặp trong 冷蔵庫 (tủ lạnh) và 要冷蔵 (cần bảo quản lạnh).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 1: 要冷蔵. Gồm bộ 冫 (băng) + 東 (đông).
  // =========================================================================
  {
    id: 117,
    kanji: "凍",
    kana: "トウ・こお-る・こご-える",
    particle: "10画",
    type: "漢字",
    hanViet: "ĐÔNG",
    kanjiDetail: "凍 (ĐÔNG): đông cứng, đóng băng, cấp đông",
    onReading: "トウ",
    onWords: [
      { word: "冷凍庫", reading: "れいとうこ", meaning: "tủ đông, ngăn đá" }
    ],
    kunReading: "こお-る・こご-える",
    kunWords: [
      { word: "凍る", reading: "こおる", meaning: "đóng băng" },
      { word: "凍える", reading: "こごえる", meaning: "cóng lạnh, tê cóng" }
    ],
    exceptions: [],
    meaning: "冷凍庫 (れいとうこ: tủ đông, ngăn đá) • 凍る (こおる: đóng băng) • 凍える (こごえる: cóng lạnh, tê cóng)",
    notes: "Tuần 3 • Ngày 1: 要冷蔵. Gồm bộ 冫 (băng) + 東 (đông).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 1: 要冷蔵. Gồm bộ 广 (mái nhà) + 車 (xe). Cũng dùng trong 冷蔵庫, 冷凍庫.
  // =========================================================================
  {
    id: 118,
    kanji: "庫",
    kana: "コ",
    particle: "10画",
    type: "漢字",
    hanViet: "KHỐ",
    kanjiDetail: "庫 (KHỐ): kho, tủ chứa, nhà để xe",
    onReading: "コ",
    onWords: [
      { word: "金庫", reading: "きんこ", meaning: "két sắt" },
      { word: "車庫", reading: "しゃこ", meaning: "nhà để xe, gara" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "金庫 (きんこ: két sắt) • 車庫 (しゃこ: nhà để xe, gara)",
    notes: "Tuần 3 • Ngày 1: 要冷蔵. Gồm bộ 广 (mái nhà) + 車 (xe). Cũng dùng trong 冷蔵庫, 冷凍庫.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 1: 要冷蔵. 召し上がる là tôn kính ngữ của 食べる và 飲む.
  // =========================================================================
  {
    id: 119,
    kanji: "召",
    kana: "ショウ・め-す",
    particle: "5画",
    type: "漢字",
    hanViet: "TRIỆU",
    kanjiDetail: "召 (TRIỆU): mời gọi; dùng trong kính ngữ ăn/uống",
    onReading: "ショウ",
    onWords: [
      { word: "召集", reading: "しょうしゅう", meaning: "triệu tập" }
    ],
    kunReading: "め-す",
    kunWords: [
      { word: "召し上がる", reading: "めしあがる", meaning: "dùng bữa, ăn/uống — kính ngữ" }
    ],
    exceptions: [],
    meaning: "召集 (しょうしゅう: triệu tập) • 召し上がる (めしあがる: dùng bữa, ăn/uống — kính ngữ)",
    notes: "Tuần 3 • Ngày 1: 要冷蔵. 召し上がる là tôn kính ngữ của 食べる và 飲む.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 1: 要冷蔵. Dùng cho cả bảo quản thực phẩm và lưu tệp máy tính.
  // =========================================================================
  {
    id: 120,
    kanji: "保",
    kana: "ホ・たも-つ",
    particle: "9画",
    type: "漢字",
    hanViet: "BẢO",
    kanjiDetail: "保 (BẢO): bảo quản, gìn giữ, duy trì",
    onReading: "ホ",
    onWords: [
      { word: "保存する", reading: "ほぞんする", meaning: "bảo quản, lưu giữ" }
    ],
    kunReading: "たも-つ",
    kunWords: [
      { word: "保つ", reading: "たもつ", meaning: "duy trì, giữ gìn" }
    ],
    exceptions: [],
    meaning: "保存する (ほぞんする: bảo quản, lưu giữ) • 保つ (たもつ: duy trì, giữ gìn)",
    notes: "Tuần 3 • Ngày 1: 要冷蔵. Dùng cho cả bảo quản thực phẩm và lưu tệp máy tính.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 1: 要冷蔵. Chú ý ご存じ (tôn kính ngữ của 知っている) và 存じません (khiêm nhường ngữ của 知りません).
  // =========================================================================
  {
    id: 121,
    kanji: "存",
    kana: "ゾン・ソン",
    particle: "6画",
    type: "漢字",
    hanViet: "TỒN",
    kanjiDetail: "存 (TỒN): tồn tại, giữ gìn; biết (kính/khiêm nhường ngữ)",
    onReading: "ゾン・ソン",
    onWords: [
      { word: "ご存じです", reading: "ごぞんじです", meaning: "biết — kính ngữ" },
      { word: "存じません", reading: "ぞんじません", meaning: "không biết — khiêm nhường ngữ" },
      { word: "存在", reading: "そんざい", meaning: "sự tồn tại" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "ご存じです (ごぞんじです: biết — kính ngữ) • 存じません (ぞんじません: không biết — khiêm nhường ngữ) • 存在 (そんざい: sự tồn tại)",
    notes: "Tuần 3 • Ngày 1: 要冷蔵. Chú ý ご存じ (tôn kính ngữ của 知っている) và 存じません (khiêm nhường ngữ của 知りません).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 1: 要冷蔵. Chú ý biến âm 必死 (ひっし).
  // =========================================================================
  {
    id: 122,
    kanji: "必",
    kana: "ヒツ・かなら-ず",
    particle: "5画",
    type: "漢字",
    hanViet: "TẤT",
    kanjiDetail: "必 (TẤT): tất yếu, nhất định, chắc chắn",
    onReading: "ヒツ",
    onWords: [
      { word: "必要(な)", reading: "ひつよう", meaning: "cần thiết" },
      { word: "必死(に)", reading: "ひっし", meaning: "hết sức, liều mạng" }
    ],
    kunReading: "かなら-ず",
    kunWords: [
      { word: "必ず", reading: "かならず", meaning: "nhất định, chắc chắn" }
    ],
    exceptions: [],
    meaning: "必要(な) (ひつよう: cần thiết) • 必死(に) (ひっし: hết sức, liều mạng) • 必ず (かならず: nhất định, chắc chắn)",
    notes: "Tuần 3 • Ngày 1: 要冷蔵. Chú ý biến âm 必死 (ひっし).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 2: 消費期限 (しょうひきげん: hạn sử dụng). Gồm 弗 + 貝 (tiền bạc).
  // =========================================================================
  {
    id: 123,
    kanji: "費",
    kana: "ヒ・つい-やす",
    particle: "12画",
    type: "漢字",
    hanViet: "PHÍ",
    kanjiDetail: "費 (PHÍ): chi phí, tiêu dùng, tốn kém",
    onReading: "ヒ",
    onWords: [
      { word: "費用", reading: "ひよう", meaning: "chi phí" },
      { word: "消費者", reading: "しょうひしゃ", meaning: "người tiêu dùng" },
      { word: "旅費", reading: "りょひ", meaning: "chi phí du lịch/đi lại" },
      { word: "会費", reading: "かいひ", meaning: "hội phí" }
    ],
    kunReading: "つい-やす",
    kunWords: [
      { word: "費やす", reading: "ついやす", meaning: "tiêu tốn, dành (thời gian, tiền bạc)" }
    ],
    exceptions: [],
    meaning: "費用 (ひよう: chi phí) • 消費者 (しょうひしゃ: người tiêu dùng) • 旅費 (りょひ: chi phí du lịch/đi lại) • 会費 (かいひ: hội phí) • 費やす (ついやす: tiêu tốn, dành (thời gian, tiền bạc))",
    notes: "Tuần 3 • Ngày 2: 消費期限 (しょうひきげん: hạn sử dụng). Gồm 弗 + 貝 (tiền bạc).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 2: 消費期限. Cặp từ trái nghĩa: 長期 (dài hạn) ⇔ 短期 (ngắn hạn).
  // =========================================================================
  {
    id: 124,
    kanji: "期",
    kana: "キ・ゴ",
    particle: "12画",
    type: "漢字",
    hanViet: "KỲ",
    kanjiDetail: "期 (KỲ): kỳ hạn, thời kỳ, định kỳ",
    onReading: "キ・ゴ",
    onWords: [
      { word: "期間", reading: "きかん", meaning: "khoảng thời gian, thời hạn" },
      { word: "定期券", reading: "ていきけん", meaning: "vé tháng" },
      { word: "長期", reading: "ちょうき", meaning: "dài hạn" },
      { word: "短期", reading: "たんき", meaning: "ngắn hạn" },
      { word: "最期", reading: "さいご", meaning: "lúc lâm chung, giờ phút cuối đời" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "期間 (きかん: khoảng thời gian, thời hạn) • 定期券 (ていきけん: vé tháng) • 長期 (ちょうき: dài hạn) • 短期 (たんき: ngắn hạn) • 最期 (さいご: lúc lâm chung, giờ phút cuối đời)",
    notes: "Tuần 3 • Ngày 2: 消費期限. Cặp từ trái nghĩa: 長期 (dài hạn) ⇔ 短期 (ngắn hạn).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 2: 消費期限. Gồm bộ 阝 + 艮 (tổng 9 nét).
  // =========================================================================
  {
    id: 125,
    kanji: "限",
    kana: "ゲン・かぎ-る",
    particle: "9画",
    type: "漢字",
    hanViet: "HẠN",
    kanjiDetail: "限 (HẠN): giới hạn, kỳ hạn, hạn chế",
    onReading: "ゲン",
    onWords: [
      { word: "期限", reading: "きげん", meaning: "kỳ hạn, thời hạn" },
      { word: "限度", reading: "げんど", meaning: "giới hạn, mức tối đa" },
      { word: "限定", reading: "げんてい", meaning: "giới hạn, bản giới hạn" }
    ],
    kunReading: "かぎ-る",
    kunWords: [
      { word: "限る", reading: "かぎる", meaning: "giới hạn, hạn chế" }
    ],
    exceptions: [],
    meaning: "期限 (きげん: kỳ hạn, thời hạn) • 限度 (げんど: giới hạn, mức tối đa) • 限る (かぎる: giới hạn, hạn chế) • 限定 (げんてい: giới hạn, bản giới hạn)",
    notes: "Tuần 3 • Ngày 2: 消費期限. Gồm bộ 阝 + 艮 (tổng 9 nét).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 2: 消費期限. Ví dụ: 日本製 (にほんせい: sản xuất tại Nhật), 木製 (もくせい: làm bằng gỗ).
  // =========================================================================
  {
    id: 126,
    kanji: "製",
    kana: "セイ",
    particle: "14画",
    type: "漢字",
    hanViet: "CHẾ",
    kanjiDetail: "製 (CHẾ): chế tạo, sản xuất, làm bằng",
    onReading: "セイ",
    onWords: [
      { word: "○○製", reading: "○○せい", meaning: "sản xuất tại/bằng ○○" },
      { word: "製品", reading: "せいひん", meaning: "sản phẩm" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "○○製 (○○せい: sản xuất tại/bằng ○○) • 製品 (せいひん: sản phẩm)",
    notes: "Tuần 3 • Ngày 2: 消費期限. Ví dụ: 日本製 (にほんせい: sản xuất tại Nhật), 木製 (もくせい: làm bằng gỗ).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 2: 消費期限. 製造年月日 (せいぞうねんがっぴ: ngày tháng năm sản xuất).
  // =========================================================================
  {
    id: 127,
    kanji: "造",
    kana: "ゾウ・つく-る",
    particle: "10画",
    type: "漢字",
    hanViet: "TẠO",
    kanjiDetail: "造 (TẠO): chế tạo, xây dựng, sản xuất quy mô lớn",
    onReading: "ゾウ",
    onWords: [
      { word: "製造", reading: "せいぞう", meaning: "chế tạo, sản xuất" }
    ],
    kunReading: "つく-る",
    kunWords: [
      { word: "造る", reading: "つくる", meaning: "tạo ra, chế tạo" }
    ],
    exceptions: [],
    meaning: "製造 (せいぞう: chế tạo, sản xuất) • 造る (つくる: tạo ra, chế tạo)",
    notes: "Tuần 3 • Ngày 2: 消費期限. 製造年月日 (せいぞうねんがっぴ: ngày tháng năm sản xuất).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 2: 消費期限. Phân biệt 消費期限 (hạn dùng an toàn) và 賞味期限 (hạn giữ được vị ngon nhất).
  // =========================================================================
  {
    id: 128,
    kanji: "賞",
    kana: "ショウ",
    particle: "15画",
    type: "漢字",
    hanViet: "THƯỞNG",
    kanjiDetail: "賞 (THƯỞNG): giải thưởng, thưởng thức",
    onReading: "ショウ",
    onWords: [
      { word: "賞", reading: "しょう", meaning: "giải thưởng" },
      { word: "賞味期限", reading: "しょうみきげん", meaning: "hạn sử dụng ngon nhất" },
      { word: "賞金", reading: "しょうきん", meaning: "tiền thưởng" },
      { word: "賞品", reading: "しょうひん", meaning: "quà thưởng, giải thưởng" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "賞 (しょう: giải thưởng) • 賞味期限 (しょうみきげん: hạn sử dụng ngon nhất) • 賞金 (しょうきん: tiền thưởng) • 賞品 (しょうひん: quà thưởng, giải thưởng)",
    notes: "Tuần 3 • Ngày 2: 消費期限. Phân biệt 消費期限 (hạn dùng an toàn) và 賞味期限 (hạn giữ được vị ngon nhất).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 2: 消費期限. Lưu ý biến âm của 文法 (ぶんぽう).
  // =========================================================================
  {
    id: 129,
    kanji: "法",
    kana: "ホウ",
    particle: "8画",
    type: "漢字",
    hanViet: "PHÁP",
    kanjiDetail: "法 (PHÁP): phương pháp, quy tắc, pháp luật",
    onReading: "ホウ",
    onWords: [
      { word: "方法", reading: "ほうほう", meaning: "phương pháp, cách thức" },
      { word: "文法", reading: "ぶんぽう", meaning: "ngữ pháp" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "方法 (ほうほう: phương pháp, cách thức) • 文法 (ぶんぽう: ngữ pháp)",
    notes: "Tuần 3 • Ngày 2: 消費期限. Lưu ý biến âm của 文法 (ぶんぽう).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 2: 消費期限. 温かい dùng cho vật/món ăn/tấm lòng, 暖かい dùng cho thời tiết.
  // =========================================================================
  {
    id: 130,
    kanji: "温",
    kana: "オン・あたたか-い・あたた-まる・あたた-める",
    particle: "12画",
    type: "漢字",
    hanViet: "ÔN",
    kanjiDetail: "温 (ÔN): ấm áp, nhiệt độ",
    onReading: "オン",
    onWords: [
      { word: "温度", reading: "おんど", meaning: "nhiệt độ" },
      { word: "気温", reading: "きおん", meaning: "nhiệt độ không khí" },
      { word: "常温", reading: "じょうおん", meaning: "nhiệt độ thường" }
    ],
    kunReading: "あたたか-い・あたた-まる・あたた-める",
    kunWords: [
      { word: "温かい", reading: "あたたかい", meaning: "ấm áp" },
      { word: "温まる", reading: "あたたまる", meaning: "ấm lên — tự động từ" },
      { word: "温める", reading: "あたためる", meaning: "hâm nóng, làm ấm — tha động từ" }
    ],
    exceptions: [],
    meaning: "温度 (おんど: nhiệt độ) • 気温 (きおん: nhiệt độ không khí) • 温かい (あたたかい: ấm áp) • 常温 (じょうおん: nhiệt độ thường) • 温まる (あたたまる: ấm lên — tự động từ) • 温める (あたためる: hâm nóng, làm ấm — tha động từ)",
    notes: "Tuần 3 • Ngày 2: 消費期限. 温かい dùng cho vật/món ăn/tấm lòng, 暖かい dùng cho thời tiết.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 3: 自動販売機. Gồm bộ 貝 (tiền) + 反.
  // =========================================================================
  {
    id: 131,
    kanji: "販",
    kana: "ハン",
    particle: "11画",
    type: "漢字",
    hanViet: "PHIẾN",
    kanjiDetail: "販 (PHIẾN): buôn bán, bán hàng",
    onReading: "ハン",
    onWords: [
      { word: "販売", reading: "はんばい", meaning: "buôn bán, tiêu thụ" },
      { word: "自動販売機", reading: "じどうはんばいき", meaning: "máy bán hàng tự động" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "販売 (はんばい: buôn bán, tiêu thụ) • 自動販売機 (じどうはんばいき: máy bán hàng tự động)",
    notes: "Tuần 3 • Ngày 3: 自動販売機. Gồm bộ 貝 (tiền) + 反.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 3: 自動販売機. Chú ý hai từ đồng âm きかい: 機械 (máy móc) và 機会 (cơ hội).
  // =========================================================================
  {
    id: 132,
    kanji: "機",
    kana: "キ・はた",
    particle: "16画",
    type: "漢字",
    hanViet: "CƠ",
    kanjiDetail: "機 (CƠ): máy móc, cơ hội",
    onReading: "キ",
    onWords: [
      { word: "飛行機", reading: "ひこうき", meaning: "máy bay" },
      { word: "機械", reading: "きかい", meaning: "máy móc" },
      { word: "機会", reading: "きかい", meaning: "cơ hội" }
    ],
    kunReading: "はた",
    kunWords: [
      { word: "機織り", reading: "はたおり", meaning: "nghề dệt vải, khung cửi" }
    ],
    exceptions: [],
    meaning: "飛行機 (ひこうき: máy bay) • 機械 (きかい: máy móc) • 機会 (きかい: cơ hội) • 機織り (はたおり: nghề dệt vải, khung cửi)",
    notes: "Tuần 3 • Ngày 3: 自動販売機. Chú ý hai từ đồng âm きかい: 機械 (máy móc) và 機会 (cơ hội).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 3: 自動販売機. Trái nghĩa với 減 (134).
  // =========================================================================
  {
    id: 133,
    kanji: "増",
    kana: "ゾウ・ふ-える・ふ-やす・ま-す",
    particle: "14画",
    type: "漢字",
    hanViet: "TĂNG",
    kanjiDetail: "増 (TĂNG): tăng lên, làm tăng thêm",
    onReading: "ゾウ",
    onWords: [
      { word: "増加", reading: "ぞうか", meaning: "sự gia tăng" }
    ],
    kunReading: "ふ-える・ふ-やす・ま-す",
    kunWords: [
      { word: "増える", reading: "ふえる", meaning: "tăng lên — tự động từ" },
      { word: "増やす", reading: "ふやす", meaning: "làm tăng thêm — tha động từ" },
      { word: "増す", reading: "ます", meaning: "tăng thêm, gia tăng" }
    ],
    exceptions: [],
    meaning: "増加 (ぞうか: sự gia tăng) • 増える (ふえる: tăng lên — tự động từ) • 増やす (ふやす: làm tăng thêm — tha động từ) • 増す (ます: tăng thêm, gia tăng)",
    notes: "Tuần 3 • Ngày 3: 自動販売機. Trái nghĩa với 減 (134).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 3: 自動販売機. Trái nghĩa với 増 (133).
  // =========================================================================
  {
    id: 134,
    kanji: "減",
    kana: "ゲン・へ-る・へ-らす",
    particle: "12画",
    type: "漢字",
    hanViet: "GIẢM",
    kanjiDetail: "減 (GIẢM): giảm đi, cắt giảm",
    onReading: "ゲン",
    onWords: [
      { word: "減少", reading: "げんしょう", meaning: "sự suy giảm" }
    ],
    kunReading: "へ-る・へ-らす",
    kunWords: [
      { word: "減る", reading: "へる", meaning: "giảm đi — tự động từ" },
      { word: "減らす", reading: "へらす", meaning: "làm giảm bớt — tha động từ" }
    ],
    exceptions: [],
    meaning: "減少 (げんしょう: sự suy giảm) • 減る (へる: giảm đi — tự động từ) • 減らす (へらす: làm giảm bớt — tha động từ)",
    notes: "Tuần 3 • Ngày 3: 自動販売機. Trái nghĩa với 増 (133).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 3: 自動販売機. Cặp trái nghĩa: 増量 ⇔ 減量.
  // =========================================================================
  {
    id: 135,
    kanji: "量",
    kana: "リョウ・はか-る",
    particle: "12画",
    type: "漢字",
    hanViet: "LƯỢNG",
    kanjiDetail: "量 (LƯỢNG): số lượng, khối lượng, đo lường",
    onReading: "リョウ",
    onWords: [
      { word: "量", reading: "りょう", meaning: "lượng" },
      { word: "数量", reading: "すうりょう", meaning: "số lượng" },
      { word: "増量", reading: "ぞうりょう", meaning: "tăng lượng" },
      { word: "減量", reading: "げんりょう", meaning: "giảm lượng, giảm cân" }
    ],
    kunReading: "はか-る",
    kunWords: [
      { word: "量る", reading: "はかる", meaning: "cân, đo lường (trọng lượng, dung tích)" }
    ],
    exceptions: [],
    meaning: "量 (りょう: lượng) • 数量 (すうりょう: số lượng) • 増量 (ぞうりょう: tăng lượng) • 減量 (げんりょう: giảm lượng, giảm cân) • 量る (はかる: cân, đo lường (trọng lượng, dung tích))",
    notes: "Tuần 3 • Ngày 3: 自動販売機. Cặp trái nghĩa: 増量 ⇔ 減量.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 3: 自動販売機. Chú ý phân biệt với 水 (4 nét) — 氷 có thêm dấu chấm ở trên bên trái (5 nét).
  // =========================================================================
  {
    id: 136,
    kanji: "氷",
    kana: "ヒョウ・こおり",
    particle: "5画",
    type: "漢字",
    hanViet: "BĂNG",
    kanjiDetail: "氷 (BĂNG): nước đá, băng giá",
    onReading: "ヒョウ",
    onWords: [
      { word: "氷山", reading: "ひょうざん", meaning: "tảng băng trôi" }
    ],
    kunReading: "こおり",
    kunWords: [
      { word: "氷", reading: "こおり", meaning: "nước đá, băng" }
    ],
    exceptions: [],
    meaning: "氷山 (ひょうざん: tảng băng trôi) • 氷 (こおり: nước đá, băng)",
    notes: "Tuần 3 • Ngày 3: 自動販売機. Chú ý phân biệt với 水 (4 nét) — 氷 có thêm dấu chấm ở trên bên trái (5 nét).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 3: 自動販売機. 返却レバー (cần gạt trả lại tiền thừa trên máy bán hàng).
  // =========================================================================
  {
    id: 137,
    kanji: "返",
    kana: "ヘン・かえ-す・かえ-る",
    particle: "7画",
    type: "漢字",
    hanViet: "PHẢN",
    kanjiDetail: "返 (PHẢN): trả lại, hồi đáp, quay lại",
    onReading: "ヘン",
    onWords: [
      { word: "返事", reading: "へんじ", meaning: "hồi âm, trả lời" },
      { word: "返却", reading: "へんきゃく", meaning: "trả lại, hoàn trả" }
    ],
    kunReading: "かえ-す・かえ-る",
    kunWords: [
      { word: "返す", reading: "かえす", meaning: "trả lại" },
      { word: "返る", reading: "かえる", meaning: "trở lại, được trả lại — tự động từ" }
    ],
    exceptions: [],
    meaning: "返事 (へんじ: hồi âm, trả lời) • 返却 (へんきゃく: trả lại, hoàn trả) • 返す (かえす: trả lại) • 返る (かえる: trở lại, được trả lại — tự động từ)",
    notes: "Tuần 3 • Ngày 3: 自動販売機. 返却レバー (cần gạt trả lại tiền thừa trên máy bán hàng).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 3: 自動販売機. Thường đi kèm tiền tố lịch sự お → お湯 (おゆ).
  // =========================================================================
  {
    id: 138,
    kanji: "湯",
    kana: "トウ・ゆ",
    particle: "12画",
    type: "漢字",
    hanViet: "THANG",
    kanjiDetail: "湯 (THANG): nước nóng, nước sôi",
    onReading: "トウ",
    onWords: [
      { word: "銭湯", reading: "せんとう", meaning: "nhà tắm công cộng" }
    ],
    kunReading: "ゆ",
    kunWords: [
      { word: "(お)湯", reading: "おゆ", meaning: "nước nóng" }
    ],
    exceptions: [],
    meaning: "銭湯 (せんとう: nhà tắm công cộng) • (お)湯 (おゆ: nước nóng)",
    notes: "Tuần 3 • Ngày 3: 自動販売機. Thường đi kèm tiền tố lịch sự お → お湯 (おゆ).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 4: レシピ (Công thức nấu ăn). Gồm bộ 木 (gỗ) + 才.
  // =========================================================================
  {
    id: 139,
    kanji: "材",
    kana: "ザイ",
    particle: "7画",
    type: "漢字",
    hanViet: "TÀI",
    kanjiDetail: "材 (TÀI): nguyên liệu, vật liệu, tài liệu",
    onReading: "ザイ",
    onWords: [
      { word: "材料", reading: "ざいりょう", meaning: "nguyên liệu, vật liệu" },
      { word: "教材", reading: "きょうざい", meaning: "giáo trình, tài liệu giảng dạy" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "材料 (ざいりょう: nguyên liệu, vật liệu) • 教材 (きょうざい: giáo trình, tài liệu giảng dạy)",
    notes: "Tuần 3 • Ngày 4: レシピ (Công thức nấu ăn). Gồm bộ 木 (gỗ) + 才.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 4: レシピ.
  // =========================================================================
  {
    id: 140,
    kanji: "卵",
    kana: "ラン・たまご",
    particle: "7画",
    type: "漢字",
    hanViet: "NOÃN",
    kanjiDetail: "卵 (NOÃN): quả trứng",
    onReading: "ラン",
    onWords: [
      { word: "産卵", reading: "さんらん", meaning: "đẻ trứng" }
    ],
    kunReading: "たまご",
    kunWords: [
      { word: "卵", reading: "たまご", meaning: "trứng" },
      { word: "卵焼き", reading: "たまごやき", meaning: "trứng cuộn chiên kiểu Nhật" }
    ],
    exceptions: [],
    meaning: "産卵 (さんらん: đẻ trứng) • 卵 (たまご: trứng) • 卵焼き (たまごやき: trứng cuộn chiên kiểu Nhật)",
    notes: "Tuần 3 • Ngày 4: レシピ.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 4: レシピ. Chú ý trường âm ぎゅうにゅう.
  // =========================================================================
  {
    id: 141,
    kanji: "乳",
    kana: "ニュウ・ちち",
    particle: "8画",
    type: "漢字",
    hanViet: "NHŨ",
    kanjiDetail: "乳 (NHŨ): sữa",
    onReading: "ニュウ",
    onWords: [
      { word: "牛乳", reading: "ぎゅうにゅう", meaning: "sữa bò" }
    ],
    kunReading: "ちち",
    kunWords: [
      { word: "乳", reading: "ちち", meaning: "sữa, bầu sữa" }
    ],
    exceptions: [],
    meaning: "牛乳 (ぎゅうにゅう: sữa bò) • 乳 (ちち: sữa, bầu sữa)",
    notes: "Tuần 3 • Ngày 4: レシピ. Chú ý trường âm ぎゅうにゅう.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 4: レシピ. Gồm bộ 米 (gạo) + 分 (chia nhỏ).
  // =========================================================================
  {
    id: 142,
    kanji: "粉",
    kana: "フン・こな・こ",
    particle: "10画",
    type: "漢字",
    hanViet: "PHẤN",
    kanjiDetail: "粉 (PHẤN): bột, phấn",
    onReading: "フン",
    onWords: [
      { word: "花粉", reading: "かふん", meaning: "phấn hoa" }
    ],
    kunReading: "こな・こ",
    kunWords: [
      { word: "粉", reading: "こな", meaning: "bột" },
      { word: "小麦粉", reading: "こむぎこ", meaning: "bột mì" }
    ],
    exceptions: [],
    meaning: "花粉 (かふん: phấn hoa) • 粉 (こな: bột) • 小麦粉 (こむぎこ: bột mì)",
    notes: "Tuần 3 • Ngày 4: レシピ. Gồm bộ 米 (gạo) + 分 (chia nhỏ).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 4: レシピ. Lưu ý biến âm ぶくろ và cách đọc đặc biệt 足袋 (たび).
  // =========================================================================
  {
    id: 143,
    kanji: "袋",
    kana: "ふくろ",
    particle: "11画",
    type: "漢字",
    hanViet: "ĐẠI",
    kanjiDetail: "袋 (ĐẠI): túi, bao bì",
    onReading: "",
    onWords: [],
    kunReading: "ふくろ",
    kunWords: [
      { word: "袋", reading: "ふくろ", meaning: "túi" },
      { word: "紙袋", reading: "かみぶくろ", meaning: "túi giấy" },
      { word: "ごみ袋", reading: "ごみぶくろ", meaning: "túi rác" },
      { word: "手袋", reading: "てぶくろ", meaning: "găng tay" }
    ],
    exceptions: [
      { word: "足袋", reading: "たび", meaning: "tất Nhật" }
    ],
    meaning: "袋 (ふくろ: túi) • 紙袋 (かみぶくろ: túi giấy) • ごみ袋 (ごみぶくろ: túi rác) • 手袋 (てぶくろ: găng tay) • 足袋 (たび: tất Nhật)",
    notes: "Tuần 3 • Ngày 4: レシピ. Lưu ý biến âm ぶくろ và cách đọc đặc biệt 足袋 (たび).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 4: レシピ. Gồm bộ 氵 (nước) + 昆.
  // =========================================================================
  {
    id: 144,
    kanji: "混",
    kana: "コン・ま-ぜる・ま-ざる・ま-じる・こ-む",
    particle: "11画",
    type: "漢字",
    hanViet: "HỖN",
    kanjiDetail: "混 (HỖN): trộn lẫn, pha trộn, đông đúc",
    onReading: "コン",
    onWords: [
      { word: "混雑", reading: "こんざつ", meaning: "đông đúc, tắc nghẽn" }
    ],
    kunReading: "ま-ぜる・ま-ざる・ま-じる・こ-む",
    kunWords: [
      { word: "混ぜる", reading: "まぜる", meaning: "trộn lẫn" },
      { word: "混ざる", reading: "まざる", meaning: "bị trộn lẫn — tự động từ" },
      { word: "混じる", reading: "まじる", meaning: "lẫn vào, pha lẫn" },
      { word: "混む", reading: "こむ", meaning: "đông đúc, tắc nghẽn" }
    ],
    exceptions: [],
    meaning: "混雑 (こんざつ: đông đúc, tắc nghẽn) • 混ぜる (まぜる: trộn lẫn) • 混ざる (まざる: bị trộn lẫn — tự động từ) • 混じる (まじる: lẫn vào, pha lẫn) • 混む (こむ: đông đúc, tắc nghẽn)",
    notes: "Tuần 3 • Ngày 4: レシピ. Gồm bộ 氵 (nước) + 昆.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 4: レシピ. Gồm bộ 火 (lửa) + 尭.
  // =========================================================================
  {
    id: 145,
    kanji: "焼",
    kana: "ショウ・や-く・や-ける",
    particle: "12画",
    type: "漢字",
    hanViet: "THIÊU",
    kanjiDetail: "焼 (THIÊU): nướng, rán, đốt cháy",
    onReading: "ショウ",
    onWords: [
      { word: "燃焼", reading: "ねんしょう", meaning: "sự đốt cháy" }
    ],
    kunReading: "や-く・や-ける",
    kunWords: [
      { word: "焼く", reading: "やく", meaning: "nướng, rán — tha động từ" },
      { word: "焼ける", reading: "やける", meaning: "chín nướng, bị cháy — tự động từ" }
    ],
    exceptions: [],
    meaning: "燃焼 (ねんしょう: sự đốt cháy) • 焼く (やく: nướng, rán — tha động từ) • 焼ける (やける: chín nướng, bị cháy — tự động từ)",
    notes: "Tuần 3 • Ngày 4: レシピ. Gồm bộ 火 (lửa) + 尭.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 4: レシピ. Trái nghĩa với 裏 (147: mặt sau).
  // =========================================================================
  {
    id: 146,
    kanji: "表",
    kana: "ヒョウ・おもて・あらわ-す・あらわ-れる",
    particle: "8画",
    type: "漢字",
    hanViet: "BIỂU",
    kanjiDetail: "表 (BIỂU): bề mặt, mặt trước, bảng biểu, biểu thị",
    onReading: "ヒョウ",
    onWords: [
      { word: "表", reading: "ひょう", meaning: "bảng biểu" },
      { word: "表面", reading: "ひょうめん", meaning: "bề mặt" },
      { word: "発表", reading: "はっぴょう", meaning: "phát biểu, công bố" },
      { word: "代表", reading: "だいひょう", meaning: "đại diện" }
    ],
    kunReading: "おもて・あらわ-す・あらわ-れる",
    kunWords: [
      { word: "表", reading: "おもて", meaning: "mặt trước" },
      { word: "表す", reading: "あらわす", meaning: "biểu thị, thể hiện" },
      { word: "表れる", reading: "あらわれる", meaning: "biểu lộ, thể hiện ra — tự động từ" }
    ],
    exceptions: [],
    meaning: "表 (ひょう: bảng biểu) • 表面 (ひょうめん: bề mặt) • 発表 (はっぴょう: phát biểu, công bố) • 代表 (だいひょう: đại diện) • 表 (おもて: mặt trước) • 表す (あらわす: biểu thị, thể hiện) • 表れる (あらわれる: biểu lộ, thể hiện ra — tự động từ)",
    notes: "Tuần 3 • Ngày 4: レシピ. Trái nghĩa với 裏 (147: mặt sau).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 4: レシピ. Trái nghĩa với 表 (146: mặt trước).
  // =========================================================================
  {
    id: 147,
    kanji: "裏",
    kana: "リ・うら",
    particle: "13画",
    type: "漢字",
    hanViet: "LÝ",
    kanjiDetail: "裏 (LÝ): mặt sau, mặt trái, bên trong",
    onReading: "リ",
    onWords: [
      { word: "裏面", reading: "りめん", meaning: "mặt sau, mặt trái" }
    ],
    kunReading: "うら",
    kunWords: [
      { word: "裏", reading: "うら", meaning: "mặt sau, mặt trái" },
      { word: "裏返す", reading: "うらがえす", meaning: "lật ngược lại" }
    ],
    exceptions: [],
    meaning: "裏面 (りめん: mặt sau, mặt trái) • 裏 (うら: mặt sau, mặt trái) • 裏返す (うらがえす: lật ngược lại)",
    notes: "Tuần 3 • Ngày 4: レシピ. Trái nghĩa với 表 (146: mặt trước).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 5: コピー機・留守番電話. Chú ý cách đọc đặc biệt 留守番 (るすばん) và 書留 (かきとめ).
  // =========================================================================
  {
    id: 148,
    kanji: "留",
    kana: "リュウ・ル・と-める・と-まる",
    particle: "10画",
    type: "漢字",
    hanViet: "LƯU",
    kanjiDetail: "留 (LƯU): lưu lại, ở lại, giữ lại",
    onReading: "リュウ・ル",
    onWords: [
      { word: "留学", reading: "りゅうがく", meaning: "du học" },
      { word: "留守番", reading: "るすばん", meaning: "trông nhà" },
      { word: "保留", reading: "ほりゅう", meaning: "bảo lưu, tạm hoãn" }
    ],
    kunReading: "と-める・と-まる",
    kunWords: [
      { word: "書留", reading: "かきとめ", meaning: "thư bảo đảm" },
      { word: "留まる", reading: "とまる", meaning: "dừng lại, lưu lại" }
    ],
    exceptions: [],
    meaning: "留学 (りゅうがく: du học) • 留守番 (るすばん: trông nhà) • 保留 (ほりゅう: bảo lưu, tạm hoãn) • 書留 (かきとめ: thư bảo đảm) • 留まる (とまる: dừng lại, lưu lại)",
    notes: "Tuần 3 • Ngày 5: コピー機・留守番電話. Chú ý cách đọc đặc biệt 留守番 (るすばん) và 書留 (かきとめ).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 5: コピー機・留守番電話. 留守 (るす) có nghĩa là không có ở nhà.
  // =========================================================================
  {
    id: 149,
    kanji: "守",
    kana: "シュ・ス・まも-る・もり",
    particle: "6画",
    type: "漢字",
    hanViet: "THỦ",
    kanjiDetail: "守 (THỦ): bảo vệ, giữ gìn, tuân thủ",
    onReading: "シュ・ス",
    onWords: [
      { word: "守備", reading: "しゅび", meaning: "phòng thủ" },
      { word: "留守", reading: "るす", meaning: "vắng nhà" }
    ],
    kunReading: "まも-る・もり",
    kunWords: [
      { word: "守る", reading: "まもる", meaning: "bảo vệ, tuân thủ" },
      { word: "子守", reading: "こもり", meaning: "việc trông trẻ" }
    ],
    exceptions: [],
    meaning: "守備 (しゅび: phòng thủ) • 留守 (るす: vắng nhà) • 守る (まもる: bảo vệ, tuân thủ) • 子守 (こもり: việc trông trẻ)",
    notes: "Tuần 3 • Ngày 5: コピー機・留守番電話. 留守 (るす) có nghĩa là không có ở nhà.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 5: コピー機・留守番電話. Trái nghĩa với 薄い (151: nhạt, mỏng).
  // =========================================================================
  {
    id: 150,
    kanji: "濃",
    kana: "ノウ・こ-い",
    particle: "16画",
    type: "漢字",
    hanViet: "NỒNG",
    kanjiDetail: "濃 (NỒNG): đậm, đặc, nồng",
    onReading: "ノウ",
    onWords: [
      { word: "濃度", reading: "のうど", meaning: "nồng độ" }
    ],
    kunReading: "こ-い",
    kunWords: [
      { word: "濃い", reading: "こい", meaning: "đậm màu, đặc, đậm vị" }
    ],
    exceptions: [],
    meaning: "濃度 (のうど: nồng độ) • 濃い (こい: đậm màu, đặc, đậm vị)",
    notes: "Tuần 3 • Ngày 5: コピー機・留守番電話. Trái nghĩa với 薄い (151: nhạt, mỏng).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 5: コピー機・留守番電話. Trái nghĩa với 濃い (150: đậm) và 厚い (dày).
  // =========================================================================
  {
    id: 151,
    kanji: "薄",
    kana: "ハク・うす-い・うす-める・うす-れる",
    particle: "16画",
    type: "漢字",
    hanViet: "BẠC",
    kanjiDetail: "薄 (BẠC): mỏng, nhạt (màu, vị)",
    onReading: "ハク",
    onWords: [
      { word: "希薄", reading: "きはく", meaning: "loãng, mờ nhạt" }
    ],
    kunReading: "うす-い・うす-める・うす-れる",
    kunWords: [
      { word: "薄い", reading: "うすい", meaning: "mỏng, nhạt màu, nhạt vị" },
      { word: "薄める", reading: "うすめる", meaning: "pha loãng" },
      { word: "薄れる", reading: "うすれる", meaning: "nhạt dần, phai nhạt" }
    ],
    exceptions: [],
    meaning: "希薄 (きはく: loãng, mờ nhạt) • 薄い (うすい: mỏng, nhạt màu, nhạt vị) • 薄める (うすめる: pha loãng) • 薄れる (うすれる: nhạt dần, phai nhạt)",
    notes: "Tuần 3 • Ngày 5: コピー機・留守番電話. Trái nghĩa với 濃い (150: đậm) và 厚い (dày).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 5: コピー機・留守番電話. 部数 (ぶすう: số bản photo). Lưu ý cách đọc đặc biệt 部屋 (へや).
  // =========================================================================
  {
    id: 152,
    kanji: "部",
    kana: "ブ",
    particle: "11画",
    type: "漢字",
    hanViet: "BỘ",
    kanjiDetail: "部 (BỘ): bộ phận, khoa, phòng ban, bản sao",
    onReading: "ブ",
    onWords: [
      { word: "部分", reading: "ぶぶん", meaning: "bộ phận, phần" },
      { word: "学部", reading: "がくぶ", meaning: "khoa đại học" },
      { word: "部長", reading: "ぶちょう", meaning: "trưởng phòng" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [
      { word: "部屋", reading: "へや", meaning: "căn phòng" }
    ],
    meaning: "部分 (ぶぶん: bộ phận, phần) • 学部 (がくぶ: khoa đại học) • 部長 (ぶちょう: trưởng phòng) • 部屋 (へや: căn phòng)",
    notes: "Tuần 3 • Ngày 5: コピー機・留守番電話. 部数 (ぶすう: số bản photo). Lưu ý cách đọc đặc biệt 部屋 (へや).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 5: コピー機・留守番電話. Cũng dùng trong 部数 (ぶすう: số bản).
  // =========================================================================
  {
    id: 153,
    kanji: "数",
    kana: "スウ・かず・かぞ-える",
    particle: "13画",
    type: "漢字",
    hanViet: "SỐ",
    kanjiDetail: "数 (SỐ): con số, số lượng, đếm",
    onReading: "スウ",
    onWords: [
      { word: "数字", reading: "すうじ", meaning: "chữ số" },
      { word: "数学", reading: "すうがく", meaning: "toán học" }
    ],
    kunReading: "かず・かぞ-える",
    kunWords: [
      { word: "数", reading: "かず", meaning: "số lượng" },
      { word: "数える", reading: "かぞえる", meaning: "đếm" }
    ],
    exceptions: [],
    meaning: "数字 (すうじ: chữ số) • 数学 (すうがく: toán học) • 数 (かず: số lượng) • 数える (かぞえる: đếm)",
    notes: "Tuần 3 • Ngày 5: コピー機・留守番電話. Cũng dùng trong 部数 (ぶすう: số bản).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 5: コピー機・留守番電話. Cũng dùng làm lượng từ: 3件 (さんけん: 3 việc/tin nhắn).
  // =========================================================================
  {
    id: 154,
    kanji: "件",
    kana: "ケン",
    particle: "6画",
    type: "漢字",
    hanViet: "KIỆN",
    kanjiDetail: "件 (KIỆN): sự việc, vụ việc, đề mục",
    onReading: "ケン",
    onWords: [
      { word: "件名", reading: "けんめい", meaning: "tiêu đề, chủ đề" },
      { word: "事件", reading: "じけん", meaning: "vụ án, sự kiện" },
      { word: "用件", reading: "ようけん", meaning: "công việc cần giải quyết" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "件名 (けんめい: tiêu đề, chủ đề) • 事件 (じけん: vụ án, sự kiện) • 用件 (ようけん: công việc cần giải quyết)",
    notes: "Tuần 3 • Ngày 5: コピー機・留守番電話. Cũng dùng làm lượng từ: 3件 (さんけん: 3 việc/tin nhắn).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 5: コピー機・留守番電話. Lưu ý cách đọc đặc biệt 再来週 (さらいしゅう).
  // =========================================================================
  {
    id: 155,
    kanji: "再",
    kana: "サイ・サ・ふたた-び",
    particle: "6画",
    type: "漢字",
    hanViet: "TÁI",
    kanjiDetail: "再 (TÁI): lại lần nữa, lặp lại",
    onReading: "サイ・サ",
    onWords: [
      { word: "再入国", reading: "さいにゅうこく", meaning: "tái nhập cảnh" },
      { word: "再ダイヤル", reading: "さいダイヤル", meaning: "gọi lại số gần nhất" },
      { word: "再生", reading: "さいせい", meaning: "phát lại, tái chế" },
      { word: "再来週", reading: "さらいしゅう", meaning: "tuần sau nữa" }
    ],
    kunReading: "ふたた-び",
    kunWords: [
      { word: "再び", reading: "ふたたび", meaning: "một lần nữa, lại nữa" }
    ],
    exceptions: [],
    meaning: "再入国 (さいにゅうこく: tái nhập cảnh) • 再ダイヤル (さいダイヤル: gọi lại số gần nhất) • 再生 (さいせい: phát lại, tái chế) • 再来週 (さらいしゅう: tuần sau nữa) • 再び (ふたたび: một lần nữa, lại nữa)",
    notes: "Tuần 3 • Ngày 5: コピー機・留守番電話. Lưu ý cách đọc đặc biệt 再来週 (さらいしゅう).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 6: 携帯電話 (Điện thoại di động).
  // =========================================================================
  {
    id: 156,
    kanji: "接",
    kana: "セツ・つ-ぐ",
    particle: "11画",
    type: "漢字",
    hanViet: "TIẾP",
    kanjiDetail: "接 (TIẾP): tiếp xúc, kết nối, gặp gỡ",
    onReading: "セツ",
    onWords: [
      { word: "接続", reading: "せつぞく", meaning: "kết nối" },
      { word: "面接", reading: "めんせつ", meaning: "phỏng vấn" }
    ],
    kunReading: "つ-ぐ",
    kunWords: [
      { word: "接ぐ", reading: "つぐ", meaning: "nối lại, ghép cành" }
    ],
    exceptions: [],
    meaning: "接続 (せつぞく: kết nối) • 面接 (めんせつ: phỏng vấn) • 接ぐ (つぐ: nối lại, ghép cành)",
    notes: "Tuần 3 • Ngày 6: 携帯電話 (Điện thoại di động).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 6: 携帯電話. Cũng dùng dạng danh từ 続き (つづき: phần tiếp theo).
  // =========================================================================
  {
    id: 157,
    kanji: "続",
    kana: "ゾク・つづ-く・つづ-ける",
    particle: "13画",
    type: "漢字",
    hanViet: "TỤC",
    kanjiDetail: "続 (TỤC): tiếp tục, tiếp nối, liên tục",
    onReading: "ゾク",
    onWords: [
      { word: "接続", reading: "せつぞく", meaning: "kết nối" }
    ],
    kunReading: "つづ-く・つづ-ける",
    kunWords: [
      { word: "続く", reading: "つづく", meaning: "tiếp diễn — tự động từ" },
      { word: "続ける", reading: "つづける", meaning: "tiếp tục — tha động từ" }
    ],
    exceptions: [],
    meaning: "接続 (せつぞく: kết nối) • 続く (つづく: tiếp diễn — tự động từ) • 続ける (つづける: tiếp tục — tha động từ)",
    notes: "Tuần 3 • Ngày 6: 携帯電話. Cũng dùng dạng danh từ 続き (つづき: phần tiếp theo).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 6: 携帯電話. Chú ý đọc là ひょうじ (表示) và しじ (指示).
  // =========================================================================
  {
    id: 158,
    kanji: "示",
    kana: "ジ・シ・しめ-す",
    particle: "5画",
    type: "漢字",
    hanViet: "THỊ",
    kanjiDetail: "示 (THỊ): hiển thị, chỉ dẫn, bày tỏ",
    onReading: "ジ・シ",
    onWords: [
      { word: "表示", reading: "ひょうじ", meaning: "hiển thị, biểu thị" },
      { word: "指示", reading: "しじ", meaning: "chỉ thị, hướng dẫn" },
      { word: "示唆", reading: "しさ", meaning: "gợi ý, ám chỉ" }
    ],
    kunReading: "しめ-す",
    kunWords: [
      { word: "示す", reading: "しめす", meaning: "chỉ ra, cho thấy" }
    ],
    exceptions: [],
    meaning: "表示 (ひょうじ: hiển thị, biểu thị) • 指示 (しじ: chỉ thị, hướng dẫn) • 示唆 (しさ: gợi ý, ám chỉ) • 示す (しめす: chỉ ra, cho thấy)",
    notes: "Tuần 3 • Ngày 6: 携帯電話. Chú ý đọc là ひょうじ (表示) và しじ (指示).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 6: 携帯電話. Nút 「戻る」 (Quay lại) trên điện thoại/trình duyệt.
  // =========================================================================
  {
    id: 159,
    kanji: "戻",
    kana: "もど-る・もど-す",
    particle: "7画",
    type: "漢字",
    hanViet: "LỆ",
    kanjiDetail: "戻 (LỆ): quay lại, trở về, trả về chỗ cũ",
    onReading: "",
    onWords: [],
    kunReading: "もど-る・もど-す",
    kunWords: [
      { word: "戻る", reading: "もどる", meaning: "quay lại, trở về — tự động từ" },
      { word: "戻す", reading: "もどす", meaning: "trả lại chỗ cũ — tha động từ" }
    ],
    exceptions: [],
    meaning: "戻る (もどる: quay lại, trở về — tự động từ) • 戻す (もどす: trả lại chỗ cũ — tha động từ)",
    notes: "Tuần 3 • Ngày 6: 携帯電話. Nút 「戻る」 (Quay lại) trên điện thoại/trình duyệt.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 6: 携帯電話. 送信完了 (そうしんかんりょう: đã gửi xong).
  // =========================================================================
  {
    id: 160,
    kanji: "完",
    kana: "カン",
    particle: "7画",
    type: "漢字",
    hanViet: "HOÀN",
    kanjiDetail: "完 (HOÀN): hoàn thành, hoàn tất, hoàn hảo",
    onReading: "カン",
    onWords: [
      { word: "完了", reading: "かんりょう", meaning: "hoàn tất, hoàn thành" },
      { word: "完全(な)", reading: "かんぜん", meaning: "hoàn toàn, hoàn hảo" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "完了 (かんりょう: hoàn tất, hoàn thành) • 完全(な) (かんぜん: hoàn toàn, hoàn hảo)",
    notes: "Tuần 3 • Ngày 6: 携帯電話. 送信完了 (そうしんかんりょう: đã gửi xong).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 6: 携帯電話. Chữ Hán chỉ có 2 nét.
  // =========================================================================
  {
    id: 161,
    kanji: "了",
    kana: "リョウ",
    particle: "2画",
    type: "漢字",
    hanViet: "LIỄU",
    kanjiDetail: "了 (LIỄU): kết thúc, xong xuôi, thấu hiểu",
    onReading: "リョウ",
    onWords: [
      { word: "了解", reading: "りょうかい", meaning: "đã hiểu, đồng ý" },
      { word: "終了", reading: "しゅうりょう", meaning: "kết thúc, chấm dứt" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "了解 (りょうかい: đã hiểu, đồng ý) • 終了 (しゅうりょう: kết thúc, chấm dứt)",
    notes: "Tuần 3 • Ngày 6: 携帯電話. Chữ Hán chỉ có 2 nét.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 6: 携帯電話. Lưu ý 登山 (とざん - không có trường âm) khác 登録 (とうろく - có trường âm).
  // =========================================================================
  {
    id: 162,
    kanji: "登",
    kana: "トウ・ト・のぼ-る",
    particle: "12画",
    type: "漢字",
    hanViet: "ĐĂNG",
    kanjiDetail: "登 (ĐĂNG): leo lên, đăng ký, ghi danh",
    onReading: "トウ・ト",
    onWords: [
      { word: "登録", reading: "とうろく", meaning: "đăng ký" },
      { word: "登山", reading: "とざん", meaning: "leo núi" }
    ],
    kunReading: "のぼ-る",
    kunWords: [
      { word: "登る", reading: "のぼる", meaning: "leo lên" }
    ],
    exceptions: [],
    meaning: "登録 (とうろく: đăng ký) • 登山 (とざん: leo núi) • 登る (のぼる: leo lên)",
    notes: "Tuần 3 • Ngày 6: 携帯電話. Lưu ý 登山 (とざん - không có trường âm) khác 登録 (とうろく - có trường âm).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Ngày 6: 携帯電話. Cũng dùng trong 登録 (とうろく: đăng ký).
  // =========================================================================
  {
    id: 163,
    kanji: "録",
    kana: "ロク",
    particle: "16画",
    type: "漢字",
    hanViet: "LỤC",
    kanjiDetail: "録 (LỤC): ghi chép, ghi âm, ghi hình",
    onReading: "ロク",
    onWords: [
      { word: "記録", reading: "きろく", meaning: "ghi chép, kỷ lục" },
      { word: "録音", reading: "ろくおん", meaning: "ghi âm" },
      { word: "録画", reading: "ろくが", meaning: "ghi hình" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [],
    meaning: "記録 (きろく: ghi chép, kỷ lục) • 録音 (ろくおん: ghi âm) • 録画 (ろくが: ghi hình)",
    notes: "Tuần 3 • Ngày 6: 携帯電話. Cũng dùng trong 登録 (とうろく: đăng ký).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Quiz ③: どれが入る？
  // =========================================================================
  {
    id: 164,
    kanji: "育",
    kana: "イク・そだ-つ・そだ-てる・はぐく-む",
    particle: "8画",
    type: "漢字",
    hanViet: "DỤC",
    kanjiDetail: "育 (DỤC): nuôi dưỡng, giáo dục, trưởng thành",
    onReading: "イク",
    onWords: [
      { word: "教育", reading: "きょういく", meaning: "giáo dục" }
    ],
    kunReading: "そだ-つ・そだ-てる・はぐく-む",
    kunWords: [
      { word: "育てる", reading: "そだてる", meaning: "nuôi dưỡng, trồng — tha động từ" },
      { word: "育つ", reading: "そだつ", meaning: "lớn lên — tự động từ" },
      { word: "育む", reading: "はぐくむ", meaning: "nuôi dưỡng, ấp ủ" }
    ],
    exceptions: [],
    meaning: "教育 (きょういく: giáo dục) • 育てる (そだてる: nuôi dưỡng, trồng — tha động từ) • 育つ (そだつ: lớn lên — tự động từ) • 育む (はぐくむ: nuôi dưỡng, ấp ủ)",
    notes: "Tuần 3 • Quiz ③: どれが入る？",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Quiz ③: どれが入る？ Gồm bộ 禾 (lúa) + 重.
  // =========================================================================
  {
    id: 165,
    kanji: "種",
    kana: "シュ・たね",
    particle: "14画",
    type: "漢字",
    hanViet: "CHỦNG",
    kanjiDetail: "種 (CHỦNG): chủng loại, hạt giống",
    onReading: "シュ",
    onWords: [
      { word: "種類", reading: "しゅるい", meaning: "chủng loại, loại" }
    ],
    kunReading: "たね",
    kunWords: [
      { word: "種", reading: "たね", meaning: "hạt giống" }
    ],
    exceptions: [],
    meaning: "種類 (しゅるい: chủng loại, loại) • 種 (たね: hạt giống)",
    notes: "Tuần 3 • Quiz ③: どれが入る？ Gồm bộ 禾 (lúa) + 重.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Quiz ③: どれが入る？ Kết hợp với 種 tạo thành 種類 (しゅるい).
  // =========================================================================
  {
    id: 166,
    kanji: "類",
    kana: "ルイ・たぐ-い",
    particle: "18画",
    type: "漢字",
    hanViet: "LOẠI",
    kanjiDetail: "類 (LOẠI): chủng loại, phân loại, tài liệu",
    onReading: "ルイ",
    onWords: [
      { word: "書類", reading: "しょるい", meaning: "tài liệu, giấy tờ" },
      { word: "分類", reading: "ぶんるい", meaning: "phân loại" },
      { word: "人類", reading: "じんるい", meaning: "nhân loại" }
    ],
    kunReading: "たぐ-い",
    kunWords: [
      { word: "類", reading: "たぐい", meaning: "loại, hạng, thứ tương tự" }
    ],
    exceptions: [],
    meaning: "書類 (しょるい: tài liệu, giấy tờ) • 分類 (ぶんるい: phân loại) • 人類 (じんるい: nhân loại) • 類 (たぐい: loại, hạng, thứ tương tự)",
    notes: "Tuần 3 • Quiz ③: どれが入る？ Kết hợp với 種 tạo thành 種類 (しゅるい).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Quiz ③: どれが入る？ Dùng cho các nghề nghiệp chuyên môn.
  // =========================================================================
  {
    id: 167,
    kanji: "師",
    kana: "シ",
    particle: "10画",
    type: "漢字",
    hanViet: "SƯ",
    kanjiDetail: "師 (SƯ): thầy, người có chuyên môn cao",
    onReading: "シ",
    onWords: [
      { word: "教師", reading: "きょうし", meaning: "giáo viên" },
      { word: "医師", reading: "いし", meaning: "bác sĩ" },
      { word: "看護師", reading: "かんごし", meaning: "y tá, điều dưỡng" }
    ],
    kunReading: "",
    kunWords: [],
    exceptions: [
      { word: "師走", reading: "しわす", meaning: "tháng Chạp (tháng 12 bận rộn)" }
    ],
    meaning: "教師 (きょうし: giáo viên) • 医師 (いし: bác sĩ) • 看護師 (かんごし: y tá, điều dưỡng) • 師走 (しわす: tháng Chạp (tháng 12 bận rộn))",
    notes: "Tuần 3 • Quiz ③: どれが入る？ Dùng cho các nghề nghiệp chuyên môn.",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Quiz ③: どれが入る？ 妻 dùng khi nói về vợ mình (hoặc dùng chung trong văn viết).
  // =========================================================================
  {
    id: 168,
    kanji: "妻",
    kana: "サイ・つま",
    particle: "8画",
    type: "漢字",
    hanViet: "THÊ",
    kanjiDetail: "妻 (THÊ): vợ",
    onReading: "サイ",
    onWords: [
      { word: "夫妻", reading: "ふさい", meaning: "vợ chồng" }
    ],
    kunReading: "つま",
    kunWords: [
      { word: "妻", reading: "つま", meaning: "vợ" }
    ],
    exceptions: [],
    meaning: "夫妻 (ふさい: vợ chồng) • 妻 (つま: vợ)",
    notes: "Tuần 3 • Quiz ③: どれが入る？ 妻 dùng khi nói về vợ mình (hoặc dùng chung trong văn viết).",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Quiz ③: どれが入る？
  // =========================================================================
  {
    id: 169,
    kanji: "馬",
    kana: "バ・うま・ま",
    particle: "10画",
    type: "漢字",
    hanViet: "MÃ",
    kanjiDetail: "馬 (MÃ): con ngựa",
    onReading: "バ",
    onWords: [
      { word: "乗馬", reading: "じょうば", meaning: "cưỡi ngựa" }
    ],
    kunReading: "うま・ま",
    kunWords: [
      { word: "馬", reading: "うま", meaning: "con ngựa" },
      { word: "絵馬", reading: "えま", meaning: "thẻ gỗ cầu nguyện ở đền Thần đạo" }
    ],
    exceptions: [],
    meaning: "馬 (うま: con ngựa) • 乗馬 (じょうば: cưỡi ngựa) • 絵馬 (えま: thẻ gỗ cầu nguyện ở đền Thần đạo)",
    notes: "Tuần 3 • Quiz ③: どれが入る？",
    examples: []
  },
  // =========================================================================
  // Tuần 3 • Quiz ③: どれが入る？ Chú ý biến âm 石けん (せっけん).
  // =========================================================================
  {
    id: 170,
    kanji: "石",
    kana: "セキ・シャク・いし",
    particle: "5画",
    type: "漢字",
    hanViet: "THẠCH",
    kanjiDetail: "石 (THẠCH): hòn đá, khoáng sản",
    onReading: "セキ・シャク",
    onWords: [
      { word: "石けん", reading: "せっけん", meaning: "xà phòng" },
      { word: "石油", reading: "せきゆ", meaning: "dầu mỏ" },
      { word: "磁石", reading: "じしゃく", meaning: "nam châm" }
    ],
    kunReading: "いし",
    kunWords: [
      { word: "石", reading: "いし", meaning: "hòn đá" }
    ],
    exceptions: [
      { word: "流石", reading: "さすが", meaning: "quả nhiên, đúng là" }
    ],
    meaning: "石けん (せっけん: xà phòng) • 石油 (せきゆ: dầu mỏ) • 磁石 (じしゃく: nam châm) • 石 (いし: hòn đá) • 流石 (さすが: quả nhiên, đúng là)",
    notes: "Tuần 3 • Quiz ③: どれが入る？ Chú ý biến âm 石けん (せっけん).",
    examples: []
  },
  // =========================================================================
  // Tuần 4 • Ngày 1: 日用品 (Đồ dùng hằng ngày). Gồm bộ 石 (đá) + 少 (nhỏ).
  // =========================================================================
  {
    id: 171,
    kanji: "砂",
    kana: "サ・シャ・すな",
    particle: "9画",
    type: "漢字",
    hanViet: "SA",
    kanjiDetail: "砂 (SA): cát, hạt nhỏ như cát",
    onReading: "サ・シャ",
    onWords: [
      { word: "砂糖", reading: "さとう", meaning: "đường ăn" },
      { word: "土砂降り", reading: "どしゃぶり", meaning: "mưa như trút nước" }
    ],
    kunReading: "すな",
    kunWords: [
      { word: "砂", reading: "すな", meaning: "cát" }
    ],
    exceptions: [],
    meaning: "砂糖 (さとう: đường ăn) • 土砂降り (どしゃぶり: mưa như trút nước) • 砂 (すな: cát)",
    notes: "Tuần 4 • Ngày 1: 日用品 (Đồ dùng hằng ngày). Gồm bộ 石 (đá) + 少 (nhỏ).",
    examples: []
  },
  // =========================================================================
  // Tuần 4 • Ngày 1: 日用品.
  // =========================================================================
  {
    id: 172,
    kanji: "塩",
    kana: "エン・しお",
    particle: "13画",
    type: "漢字",
    hanViet: "DIÊM",
    kanjiDetail: "塩 (DIÊM): muối",
    onReading: "エン",
    onWords: [
      { word: "食塩", reading: "しょくえん", meaning: "muối ăn" }
    ],
    kunReading: "しお",
    kunWords: [
      { word: "塩", reading: "しお", meaning: "muối" }
    ],
    exceptions: [],
    meaning: "食塩 (しょくえん: muối ăn) • 塩 (しお: muối)",
    notes: "Tuần 4 • Ngày 1: 日用品.",
    examples: []
  },
  // =========================================================================
  // Tuần 4 • Ngày 1: 日用品. Gồm bộ 氵 (nước) + 由.
  // =========================================================================
  {
    id: 173,
    kanji: "油",
    kana: "ユ・あぶら",
    particle: "8画",
    type: "漢字",
    hanViet: "DU",
    kanjiDetail: "油 (DU): dầu ăn, dầu mỏ, dầu hỏa",
    onReading: "ユ",
    onWords: [
      { word: "しょう油", reading: "しょうゆ", meaning: "nước tương, xì dầu" },
      { word: "石油", reading: "せきゆ", meaning: "dầu mỏ" },
      { word: "灯油", reading: "とうゆ", meaning: "dầu hỏa" }
    ],
    kunReading: "あぶら",
    kunWords: [
      { word: "油", reading: "あぶら", meaning: "dầu ăn, dầu" }
    ],
    exceptions: [],
    meaning: "しょう油 (しょうゆ: nước tương, xì dầu) • 石油 (せきゆ: dầu mỏ) • 灯油 (とうゆ: dầu hỏa) • 油 (あぶら: dầu ăn, dầu)",
    notes: "Tuần 4 • Ngày 1: 日用品. Gồm bộ 氵 (nước) + 由.",
    examples: []
  },
  // =========================================================================
  // Tuần 4 • Ngày 1: 日用品. Đối chiếu với 紅茶 (175: hồng trà/trà đen).
  // =========================================================================
  {
    id: 174,
    kanji: "緑",
    kana: "リョク・みどり",
    particle: "14画",
    type: "漢字",
    hanViet: "LỤC",
    kanjiDetail: "緑 (LỤC): màu xanh lá cây, cây cối",
    onReading: "リョク",
    onWords: [
      { word: "緑茶", reading: "りょくちゃ", meaning: "trà xanh" }
    ],
    kunReading: "みどり",
    kunWords: [
      { word: "緑(色)", reading: "みどり(いろ)", meaning: "màu xanh lá cây" }
    ],
    exceptions: [],
    meaning: "緑茶 (りょくちゃ: trà xanh) • 緑(色) (みどり(いろ): màu xanh lá cây)",
    notes: "Tuần 4 • Ngày 1: 日用品. Đối chiếu với 紅茶 (175: hồng trà/trà đen).",
    examples: []
  },
  // =========================================================================
  // Tuần 4 • Ngày 1: 日用品. Gồm bộ 糸 (tơ) + 工.
  // =========================================================================
  {
    id: 175,
    kanji: "紅",
    kana: "コウ・ク・べに・くれない",
    particle: "9画",
    type: "漢字",
    hanViet: "HỒNG",
    kanjiDetail: "紅 (HỒNG): màu đỏ thắm, son đỏ",
    onReading: "コウ・ク",
    onWords: [
      { word: "紅茶", reading: "こうちゃ", meaning: "hồng trà, trà đen" },
      { word: "深紅", reading: "しんく", meaning: "màu đỏ thẫm" }
    ],
    kunReading: "べに・くれない",
    kunWords: [
      { word: "口紅", reading: "くちべに", meaning: "son môi" },
      { word: "紅", reading: "くれない", meaning: "màu đỏ thẫm" }
    ],
    exceptions: [
      { word: "紅葉", reading: "もみじ", meaning: "lá đỏ mùa thu" }
    ],
    meaning: "紅茶 (こうちゃ: hồng trà, trà đen) • 深紅 (しんく: màu đỏ thẫm) • 口紅 (くちべに: son môi) • 紅 (くれない: màu đỏ thẫm) • 紅葉 (もみじ: lá đỏ mùa thu)",
    notes: "Tuần 4 • Ngày 1: 日用品. Gồm bộ 糸 (tơ) + 工.",
    examples: []
  }
];
