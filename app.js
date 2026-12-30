(() => {
  "use strict";

  // =========================================================================
  // STATE & STORAGE (100% LOCAL / OFFLINE)
  // =========================================================================
  const STORAGE_KEY = "japanese_app_state_v1";

  const defaultState = {
    lessonId: (window.JP_LESSONS && window.JP_LESSONS[0]?.id) || "",
    learned: {},     // { "411": true }
    bookmarked: {},  // { "415": true }
    wrongQuiz: {},   // { "tf-01": true }
    dark: false,
    showFurigana: true,
    hideVi: false
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        learned: parsed.learned || {},
        bookmarked: parsed.bookmarked || {},
        wrongQuiz: parsed.wrongQuiz || {}
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }

  const state = loadState();
  const lessons = window.JP_LESSONS || [];

  function getCurrentLesson() {
    return lessons.find((l) => l.id === state.lessonId) || lessons[0];
  }

  function getWordKey(wordId) {
    const lesson = getCurrentLesson();
    return `${lesson.storagePrefix || ""}${wordId}`;
  }

  // =========================================================================
  // HELPERS: FURIGANA, SPEECH, ESCAPE
  // =========================================================================
  function renderRuby(text) {
    if (!text) return "";
    // Special case: ２人[ふたり]
    let out = text.replace(/([０-９2]+人)\[(ふたり)\]/g, "<ruby>$1<rt>$2</rt></ruby>");
    // Standard Kanji[kana]
    out = out.replace(/([一-龯々ヶヵ]+)\[([^\]]+)\]/g, "<ruby>$1<rt>$2</rt></ruby>");
    return out;
  }

  function stripMarkup(text) {
    if (!text) return "";
    return text
      .replace(/\[[^\]]+\]/g, "")
      .replace(/<[^>]+>/g, "")
      .replace(/[｛｝]/g, "")
      .trim();
  }

  function speakJapanese(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const clean = stripMarkup(text).replace(/／/g, "、").replace(/…/g, "");
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = "ja-JP";
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore if OS lacks TTS
    }
  }

  function typeBadgeHTML(type) {
    if (type === "自") return `<span class="badge badge-ji">〈自〉Tự động từ</span>`;
    if (type === "他") return `<span class="badge badge-ta">〈他〉Tha động từ</span>`;
    if (type === "自/他") return `<span class="badge badge-both">〈自/他〉Cả hai</span>`;
    if (type === "名") return `<span class="badge badge-ji">〈名〉Danh từ</span>`;
    if (type === "名・スル") return `<span class="badge badge-both">〈名・スル〉Danh động từ</span>`;
    if (type === "イ形") return `<span class="badge badge-ta">〈イ形〉Tính từ đuôi い</span>`;
    if (type === "ナ形") return `<span class="badge badge-both">〈ナ形〉Tính từ đuôi な</span>`;
    if (type === "漢字") return `<span class="badge badge-han">〈漢字〉Chữ Hán N3</span>`;
    if (type === "文法") return `<span class="badge badge-both">〈文法〉Ngữ pháp N3</span>`;
    return `<span class="badge badge-particle">${type || ""}</span>`;
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // =========================================================================
  // DOM ELEMENTS
  // =========================================================================
  const lessonSelect = document.getElementById("lessonSelect");
  const toggleFuriganaBtn = document.getElementById("toggleFuriganaBtn");
  const toggleThemeBtn = document.getElementById("toggleThemeBtn");
  const offlineStatusText = document.getElementById("offlineStatusText");

  const statTotal = document.getElementById("statTotal");
  const statLearned = document.getElementById("statLearned");
  const statBookmarked = document.getElementById("statBookmarked");
  const statExamples = document.getElementById("statExamples");

  const vocabSearch = document.getElementById("vocabSearch");
  const rangeFilter = document.getElementById("rangeFilter");
  const typeFilter = document.getElementById("typeFilter");
  const statusFilter = document.getElementById("statusFilter");
  const vocabCountHint = document.getElementById("vocabCountHint");
  const vocabList = document.getElementById("vocabList");

  const exampleSearch = document.getElementById("exampleSearch");
  const exampleRangeFilter = document.getElementById("exampleRangeFilter");
  const toggleViBtn = document.getElementById("toggleViBtn");
  const exampleCountHint = document.getElementById("exampleCountHint");
  const examplesList = document.getElementById("examplesList");

  const quizMenu = document.getElementById("quizMenu");
  const quizModeGrid = document.getElementById("quizModeGrid");
  const quizRunner = document.getElementById("quizRunner");
  const quizRangeSelect = document.getElementById("quizRangeSelect");
  const quizCountSelect = document.getElementById("quizCountSelect");
  const quizModeStyle = document.getElementById("quizModeStyle");
  const quizOrderSelect = document.getElementById("quizOrderSelect");

  // Flashcard modal
  const flashcardModal = document.getElementById("flashcardModal");
  const openFlashcardBtn = document.getElementById("openFlashcardBtn");
  const fcCloseBtn = document.getElementById("fcCloseBtn");
  const fcShuffleBtn = document.getElementById("fcShuffleBtn");
  const fcCounter = document.getElementById("fcCounter");
  const fcStage = document.getElementById("fcStage");
  const fcPrevBtn = document.getElementById("fcPrevBtn");
  const fcNextBtn = document.getElementById("fcNextBtn");
  const fcSpeakBtn = document.getElementById("fcSpeakBtn");
  const fcMarkLearnedBtn = document.getElementById("fcMarkLearnedBtn");

  // =========================================================================
  // THEME & DISPLAY PREFS
  // =========================================================================
  function applyPrefs() {
    document.body.classList.toggle("dark", !!state.dark);
    toggleThemeBtn.textContent = state.dark ? "☀️" : "🌙";

    document.body.classList.toggle("hide-furigana", !state.showFurigana);
    toggleFuriganaBtn.classList.toggle("active", !!state.showFurigana);

    document.body.classList.toggle("hide-vi", !!state.hideVi);
    toggleViBtn.textContent = state.hideVi ? "👁️ Hiện nghĩa Việt" : "👁️ Ẩn nghĩa Việt";
  }

  toggleThemeBtn.addEventListener("click", () => {
    state.dark = !state.dark;
    saveState();
    applyPrefs();
  });

  toggleFuriganaBtn.addEventListener("click", () => {
    state.showFurigana = !state.showFurigana;
    saveState();
    applyPrefs();
  });

  toggleViBtn.addEventListener("click", () => {
    state.hideVi = !state.hideVi;
    saveState();
    applyPrefs();
  });

  // =========================================================================
  // TABS
  // =========================================================================
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-tab").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
      if (btn.dataset.tab === "practice" && quizRunner.style.display === "none") {
        renderQuizMenu();
      }
    });
  });

  // =========================================================================
  // LESSON SELECTOR & FILTERS
  // =========================================================================
  function initLessons() {
    lessonSelect.innerHTML = lessons
      .map((l) => `<option value="${l.id}">${l.shortTitle} (${l.level})</option>`)
      .join("");
    lessonSelect.value = getCurrentLesson().id;
    populateRangeFilters();
  }

  function populateRangeFilters() {
    const lesson = getCurrentLesson();
    const opts = (lesson.ranges || [{ id: "all", label: "Tất cả" }])
      .map((r) => `<option value="${r.id}">${r.label}</option>`)
      .join("");
    rangeFilter.innerHTML = opts;
    exampleRangeFilter.innerHTML = opts;
    quizRangeSelect.innerHTML = opts;
  }

  lessonSelect.addEventListener("change", () => {
    state.lessonId = lessonSelect.value;
    saveState();
    populateRangeFilters();
    renderAll();
  });

  function inSelectedRange(wordId, rangeId) {
    if (!rangeId || rangeId === "all") return true;
    const lesson = getCurrentLesson();
    const r = (lesson.ranges || []).find((x) => x.id === rangeId);
    if (!r) return true;
    return wordId >= r.min && wordId <= r.max;
  }

  // =========================================================================
  // TAB 1: VOCABULARY LESSON
  // =========================================================================
  function getFilteredVocab() {
    const lesson = getCurrentLesson();
    const q = vocabSearch.value.trim().toLowerCase();
    const rId = rangeFilter.value;
    const type = typeFilter.value;
    const status = statusFilter.value;

    return lesson.vocab.filter((w) => {
      if (!inSelectedRange(w.id, rId)) return false;
      if (type !== "all" && w.type !== type) return false;
      if (status === "learned" && !state.learned[getWordKey(w.id)]) return false;
      if (status === "unlearned" && state.learned[getWordKey(w.id)]) return false;
      if (status === "bookmarked" && !state.bookmarked[getWordKey(w.id)]) return false;
      if (q) {
        const hay = `${w.id} ${w.kana} ${w.kanji} ${w.hanViet} ${w.kanjiDetail} ${w.meaning} ${w.notes || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function updateStats() {
    const lesson = getCurrentLesson();
    const total = lesson.vocab.length;
    const learnedCount = lesson.vocab.filter((w) => state.learned[getWordKey(w.id)]).length;
    const bookmarkedCount = lesson.vocab.filter((w) => state.bookmarked[getWordKey(w.id)]).length;
    const statExLabel = statExamples.previousElementSibling;
    const examplesTabBtn = document.querySelector('.nav-tab[data-tab="examples"]');

    if (lesson.isKanji) {
      const compoundCount = lesson.vocab.reduce(
        (acc, w) => acc + (w.onWords?.length || 0) + (w.kunWords?.length || 0) + (w.exceptions?.length || 0),
        0
      );
      if (statExLabel) statExLabel.textContent = "Tổng từ ghép On/Kun";
      statExamples.textContent = compoundCount;
      if (examplesTabBtn) {
        examplesTabBtn.style.display = "none";
        if (examplesTabBtn.classList.contains("active")) {
          document.querySelector('.nav-tab[data-tab="lesson"]')?.click();
        }
      }
    } else {
      const exCount = lesson.vocab.reduce((acc, w) => acc + (w.examples ? w.examples.length : 0), 0);
      if (statExLabel) statExLabel.textContent = "Tổng câu ví dụ";
      statExamples.textContent = exCount;
      if (examplesTabBtn) examplesTabBtn.style.display = "";
    }

    statTotal.textContent = total;
    statLearned.textContent = `${learnedCount}/${total}`;
    statBookmarked.textContent = bookmarkedCount;
  }

  function renderVocabList() {
    updateStats();
    const items = getFilteredVocab();
    vocabCountHint.textContent = `Hiển thị ${items.length} từ`;

    if (!items.length) {
      vocabList.innerHTML = `<div class="empty-state">Không tìm thấy từ vựng nào khớp bộ lọc.</div>`;
      return;
    }

    const lesson = getCurrentLesson();
    if (lesson.isKanji) {
      const renderCellWords = (list) =>
        list && list.length
          ? `<div class="kt-list">${list
              .map(
                (item) => `
              <div class="kt-item">
                <div>
                  <span class="kt-word">${item.word}</span>
                  <span class="kt-kana">(${item.reading})</span>
                  <span class="kt-vi">— ${item.meaning}</span>
                </div>
                <button class="kt-speak speak-word-btn" data-word="${encodeURIComponent(item.reading)}" title="Phát âm">🔊</button>
              </div>`
              )
              .join("")}</div>`
          : `<span class="kt-empty">—</span>`;

      const rowsHTML = items
        .map((w) => {
          const isLearned = !!state.learned[getWordKey(w.id)];
          const isStar = !!state.bookmarked[getWordKey(w.id)];
          const hasOn = w.onWords && w.onWords.length > 0;
          const hasKun = w.kunWords && w.kunWords.length > 0;
          const hasExc = w.exceptions && w.exceptions.length > 0;

          return `
            <tr class="${isLearned ? "learned" : ""} ${isStar ? "bookmarked" : ""}" data-id="${w.id}">
              <td class="kt-kanji-cell">
                <div class="kt-kanji-top">
                  <span class="vocab-num">#${w.id}</span>
                  <span class="kt-char">${w.kanji}</span>
                  <span class="badge badge-han">${w.hanViet}</span>
                </div>
                <div style="font-size:0.78rem; color:var(--text-muted);">${w.particle || ""} • ${w.notes || ""}</div>
                <div class="kt-meaning">${w.kanjiDetail}</div>
                <div style="display:flex; gap:5px; flex-wrap:wrap;">
                  <button class="mini-btn star-btn ${isStar ? "star" : ""}" data-id="${w.id}" title="Đánh dấu ôn kỹ">${isStar ? "★" : "☆"}</button>
                  <button class="mini-btn learn-btn ${isLearned ? "done" : ""}" data-id="${w.id}">${isLearned ? "✓ Thuộc" : "Thuộc"}</button>
                </div>
              </td>
              <td>
                ${hasOn ? `${w.onReading ? `<div class="kt-reading kt-reading-on">${w.onReading}</div>` : ""}${renderCellWords(w.onWords)}` : ""}
              </td>
              <td>
                ${hasKun ? `${w.kunReading ? `<div class="kt-reading kt-reading-kun">${w.kunReading}</div>` : ""}${renderCellWords(w.kunWords)}` : ""}
              </td>
              <td class="kt-exc-cell ${hasExc ? "has-exc" : ""}">
                ${hasExc ? renderCellWords(w.exceptions) : ""}
              </td>
            </tr>
          `;
        })
        .join("");

      vocabList.innerHTML = `
        <div class="kanji-table-wrap">
          <table class="kanji-table">
            <thead>
              <tr>
                <th>Hán tự & Nghĩa</th>
                <th class="col-on">1. Âm On</th>
                <th class="col-kun">2. Âm Kun</th>
                <th class="col-exc">3. Ngoại lệ</th>
              </tr>
            </thead>
            <tbody>${rowsHTML}</tbody>
          </table>
        </div>
      `;
      return;
    }

    function renderKanjiSections(w) {
      const renderRows = (list) =>
        list && list.length
          ? `<div class="kanji-word-list">${list
              .map(
                (item) => `
              <div class="kanji-word-row">
                <div>
                  <span class="kanji-word-main">${item.word}</span>
                  <span class="kanji-word-read">(${item.reading})</span>
                  <span class="kanji-word-vi">— ${item.meaning}</span>
                </div>
                <button class="mini-btn speak-word-btn" data-word="${encodeURIComponent(item.reading)}" title="Phát âm">🔊</button>
              </div>`
              )
              .join("")}</div>`
          : `<div style="font-size:0.84rem; color:var(--text-muted); font-style:italic;">Không có trong bài</div>`;

      const hasExc = w.exceptions && w.exceptions.length > 0;
      const excBlock = `
        <div class="kanji-block kanji-block-exc ${hasExc ? "has-exc" : "no-exc"}">
          <div class="kanji-block-header" style="color:${hasExc ? "var(--err)" : "var(--text-muted)"};">
            <span>3. Ngoại lệ</span>
          </div>
          ${hasExc ? renderRows(w.exceptions) : `<div style="font-size:0.84rem; color:var(--text-muted); font-style:italic;">Không có</div>`}
        </div>`;

      return `
        <div class="kanji-sections">
          <div class="kanji-block kanji-block-on">
            <div class="kanji-block-header" style="color:var(--ji-text);">
              <span>1. Âm On</span>
              <span class="kanji-reading-pill">${w.onReading || "—"}</span>
            </div>
            ${renderRows(w.onWords)}
          </div>
          <div class="kanji-block kanji-block-kun">
            <div class="kanji-block-header" style="color:var(--ta-text);">
              <span>2. Âm Kun</span>
              <span class="kanji-reading-pill">${w.kunReading || "—"}</span>
            </div>
            ${renderRows(w.kunWords)}
          </div>
          ${excBlock}
        </div>
      `;
    }

    vocabList.innerHTML = items
      .map((w) => {
        const isLearned = !!state.learned[getWordKey(w.id)];
        const isStar = !!state.bookmarked[getWordKey(w.id)];
        const isStructuredKanji = w.type === "漢字" && ("onWords" in w || "kunWords" in w);

        const exHTML = isStructuredKanji
          ? ""
          : (w.examples || [])
              .map(
                (ex) => `
                <div class="example-item">
                  <div>
                    <div class="example-jp">${renderRuby(ex.jp)}</div>
                    <div class="example-vi">${ex.vi}</div>
                  </div>
                  <button class="mini-btn speak-ex-btn" data-text="${encodeURIComponent(ex.jp)}" title="Đọc câu ví dụ">🔊</button>
                </div>
              `
              )
              .join("");

        return `
          <article class="vocab-card ${isLearned ? "learned" : ""} ${isStar ? "bookmarked" : ""}" data-id="${w.id}">
            <div class="vocab-top">
              <div class="vocab-head-left">
                <span class="vocab-num">#${w.id}</span>
                <span class="vocab-kanji">${w.kanji}</span>
                ${isStructuredKanji ? `<span class="badge badge-han">${w.hanViet}</span>` : `<span class="vocab-kana">${w.kana}</span>`}
                ${w.particle ? `<span class="badge badge-particle">${w.particle}</span>` : ""}
                ${typeBadgeHTML(w.type)}
              </div>
              <div class="vocab-actions">
                <button class="mini-btn speak-word-btn" data-word="${encodeURIComponent(w.kana)}" title="Phát âm">🔊</button>
                <button class="mini-btn star-btn ${isStar ? "star" : ""}" data-id="${w.id}" title="Đánh dấu ôn kỹ">${isStar ? "★" : "☆"}</button>
                <button class="mini-btn learn-btn ${isLearned ? "done" : ""}" data-id="${w.id}">${isLearned ? "✓ Đã thuộc" : "Đánh dấu thuộc"}</button>
              </div>
            </div>

            <div class="vocab-body">
              <div class="hanviet-box">
                <strong>${w.type === "文法" ? w.hanViet : `Chữ Hán (${w.hanViet})`}:</strong> ${w.kanjiDetail}
              </div>
              ${isStructuredKanji ? renderKanjiSections(w) : `<div class="vocab-meaning">${w.meaning}</div>`}
              ${w.notes ? `<div class="vocab-notes">📌 ${w.notes}</div>` : ""}
              ${exHTML ? `<div class="vocab-examples">${exHTML}</div>` : ""}
            </div>
          </article>
        `;
      })
      .join("");
  }

  vocabList.addEventListener("click", (e) => {
    const learnBtn = e.target.closest(".learn-btn");
    if (learnBtn) {
      const k = getWordKey(learnBtn.dataset.id);
      state.learned[k] = !state.learned[k];
      if (!state.learned[k]) delete state.learned[k];
      saveState();
      renderVocabList();
      return;
    }

    const starBtn = e.target.closest(".star-btn");
    if (starBtn) {
      const k = getWordKey(starBtn.dataset.id);
      state.bookmarked[k] = !state.bookmarked[k];
      if (!state.bookmarked[k]) delete state.bookmarked[k];
      saveState();
      renderVocabList();
      return;
    }

    const speakWord = e.target.closest(".speak-word-btn");
    if (speakWord) {
      speakJapanese(decodeURIComponent(speakWord.dataset.word));
      return;
    }

    const speakEx = e.target.closest(".speak-ex-btn");
    if (speakEx) {
      speakJapanese(decodeURIComponent(speakEx.dataset.text));
    }
  });

  [vocabSearch, rangeFilter, typeFilter, statusFilter].forEach((el) => {
    el.addEventListener("input", renderVocabList);
    el.addEventListener("change", renderVocabList);
  });

  // =========================================================================
  // FLASHCARD MODE
  // =========================================================================
  let fcCards = [];
  let fcIndex = 0;
  let fcFlipped = false;

  function renderFlashcard() {
    if (!fcCards.length) return;
    const w = fcCards[fcIndex];
    fcCounter.textContent = `Thẻ ${fcIndex + 1} / ${fcCards.length} • #${w.id}`;
    fcMarkLearnedBtn.textContent = state.learned[getWordKey(w.id)] ? "✓ Đã thuộc (Bỏ)" : "✓ Đánh dấu thuộc";

    if (!fcFlipped) {
      fcStage.innerHTML = `
        <div style="display:flex; gap:8px; margin-bottom:8px;">
          <span class="badge badge-particle">${w.particle}</span>
          ${typeBadgeHTML(w.type)}
        </div>
        <div class="fc-big-kanji">${w.kanji}</div>
        <div style="color:var(--text-muted); font-size:0.88rem; margin-top:12px;">Bấm vào thẻ để xem cách đọc, chữ Hán, nghĩa & ví dụ</div>
      `;
    } else {
      const isStructuredKanji = w.type === "漢字" && ("onWords" in w || "kunWords" in w);
      if (isStructuredKanji) {
        const fmt = (arr) => (arr && arr.length ? arr.map((x) => `${x.word} (${x.reading}): ${x.meaning}`).join(" • ") : "—");
        fcStage.innerHTML = `
          <div class="fc-big-kanji" style="font-size:2.4rem;">${w.kanji}</div>
          <div class="hanviet-box" style="margin:6px 0; width:100%; text-align:left;">
            <strong>${w.hanViet}:</strong> ${w.kanjiDetail}
          </div>
          <div style="width:100%; text-align:left; font-size:0.9rem; display:flex; flex-direction:column; gap:6px; margin-top:6px;">
            ${w.onWords && w.onWords.length ? `<div><strong style="color:var(--ji-text);">1. Âm On (${w.onReading || "—"}):</strong> ${fmt(w.onWords)}</div>` : ""}
            ${w.kunWords && w.kunWords.length ? `<div><strong style="color:var(--ta-text);">2. Âm Kun (${w.kunReading || "—"}):</strong> ${fmt(w.kunWords)}</div>` : ""}
            ${w.exceptions && w.exceptions.length ? `<div style="color:var(--err);"><strong>3. Từ ngoại lệ:</strong> ${fmt(w.exceptions)}</div>` : ""}
          </div>
        `;
      } else {
        const firstEx = w.examples && w.examples[0];
        fcStage.innerHTML = `
          <div class="fc-big-kana">${w.kana}</div>
          <div class="fc-big-kanji" style="font-size:2rem;">${w.kanji}</div>
          <div class="hanviet-box" style="margin:8px 0; width:100%; text-align:left;">
            <strong>${w.hanViet}:</strong> ${w.kanjiDetail}
          </div>
          <div style="font-weight:700; font-size:1.05rem; margin:4px 0;">${w.meaning}</div>
          ${
            firstEx
              ? `<div style="margin-top:10px; padding-top:10px; border-top:1px dashed var(--border); width:100%; text-align:left;">
                  <div class="example-jp">${renderRuby(firstEx.jp)}</div>
                  <div class="example-vi">${firstEx.vi}</div>
                </div>`
              : ""
          }
        `;
      }
    }
  }

  openFlashcardBtn.addEventListener("click", () => {
    const filtered = getFilteredVocab();
    fcCards = filtered.length ? filtered.slice() : getCurrentLesson().vocab.slice();
    fcIndex = 0;
    fcFlipped = false;
    flashcardModal.classList.add("open");
    renderFlashcard();
  });

  fcCloseBtn.addEventListener("click", () => flashcardModal.classList.remove("open"));
  flashcardModal.addEventListener("click", (e) => {
    if (e.target === flashcardModal) flashcardModal.classList.remove("open");
  });

  fcStage.addEventListener("click", () => {
    fcFlipped = !fcFlipped;
    renderFlashcard();
  });

  fcPrevBtn.addEventListener("click", () => {
    fcIndex = (fcIndex - 1 + fcCards.length) % fcCards.length;
    fcFlipped = false;
    renderFlashcard();
  });

  fcNextBtn.addEventListener("click", () => {
    fcIndex = (fcIndex + 1) % fcCards.length;
    fcFlipped = false;
    renderFlashcard();
  });

  fcShuffleBtn.addEventListener("click", () => {
    fcCards = shuffleArray(fcCards);
    fcIndex = 0;
    fcFlipped = false;
    renderFlashcard();
  });

  fcSpeakBtn.addEventListener("click", () => {
    const w = fcCards[fcIndex];
    if (w) speakJapanese(w.kana);
  });

  fcMarkLearnedBtn.addEventListener("click", () => {
    const w = fcCards[fcIndex];
    if (!w) return;
    const k = getWordKey(w.id);
    state.learned[k] = !state.learned[k];
    if (!state.learned[k]) delete state.learned[k];
    saveState();
    renderFlashcard();
    renderVocabList();
  });

  // =========================================================================
  // TAB 2: ALL EXAMPLES
  // =========================================================================
  function renderExamplesTab() {
    const lesson = getCurrentLesson();
    const q = exampleSearch.value.trim().toLowerCase();
    const rId = exampleRangeFilter.value;

    const rows = [];
    lesson.vocab.forEach((w) => {
      if (!inSelectedRange(w.id, rId)) return;
      (w.examples || []).forEach((ex) => {
        if (q) {
          const hay = `${w.id} ${w.kanji} ${w.kana} ${stripMarkup(ex.jp)} ${ex.vi}`.toLowerCase();
          if (!hay.includes(q)) return;
        }
        rows.push({ word: w, ex });
      });
    });

    exampleCountHint.textContent = `${rows.length} câu ví dụ`;

    if (!rows.length) {
      examplesList.innerHTML = `<div class="empty-state">Không có câu ví dụ nào khớp tìm kiếm.</div>`;
      return;
    }

    examplesList.innerHTML = rows
      .map(
        ({ word, ex }) => `
        <div class="ex-row">
          <div style="flex:1;">
            <div class="ex-meta">
              <span class="vocab-num">#${word.id}</span>
              <strong class="jp">${word.kanji}</strong>
              <span class="jp" style="color:var(--primary); font-size:0.9rem;">(${word.kana})</span>
              <span class="badge badge-han">${word.hanViet}</span>
            </div>
            <div class="example-jp">${renderRuby(ex.jp)}</div>
            <div class="example-vi">${ex.vi}</div>
          </div>
          <button class="mini-btn speak-ex-btn" data-text="${encodeURIComponent(ex.jp)}" title="Đọc câu">🔊</button>
        </div>
      `
      )
      .join("");
  }

  examplesList.addEventListener("click", (e) => {
    const speakBtn = e.target.closest(".speak-ex-btn");
    if (speakBtn) {
      speakJapanese(decodeURIComponent(speakBtn.dataset.text));
      return;
    }
    const vi = e.target.closest(".example-vi");
    if (vi && state.hideVi) {
      vi.classList.toggle("revealed");
    }
  });

  [exampleSearch, exampleRangeFilter].forEach((el) => {
    el.addEventListener("input", renderExamplesTab);
    el.addEventListener("change", renderExamplesTab);
  });

  // =========================================================================
  // TAB 3: JLPT N3 PRACTICE (MATCHING TEACHER'S FORM + 5 MONDAI)
  // =========================================================================
  const MONDAI_META = {
    m1: {
      code: "問題1 • 漢字読み",
      title: "Cách đọc Kanji (漢字読み)",
      instruction: "Chọn cách đọc Hiragana đúng cho từ gạch chân:"
    },
    m2: {
      code: "問題2 • 表記",
      title: "Chọn chữ Hán đúng (表記)",
      instruction: "Chọn chữ Hán (Kanji) đúng cho từ trong ngoặc / chỗ trống:"
    },
    m3: {
      code: "問題3 • 文脈規定",
      title: "Điền từ vào chỗ trống (文脈規定)",
      instruction: "Chọn từ thích hợp nhất điền vào （　　　）:"
    },
    m4: {
      code: "問題4 • 言い換え類義",
      title: "Từ đồng nghĩa / gần nghĩa (言い換え類義)",
      instruction: "Chọn từ có nghĩa gần nhất với từ gạch chân:"
    },
    m5: {
      code: "問題5 • 用法",
      title: "Cách dùng từ (用法)",
      instruction: "Chọn câu sử dụng từ cho sẵn ĐÚNG nhất:"
    },
    g1: {
      code: "問題1 • 文の文法1",
      title: "Điền ngữ pháp vào chỗ trống (文の文法1)",
      instruction: "Chọn đáp án đúng nhất điền vào （　　　）:"
    },
    g2: {
      code: "問題2 • 文の文法2 (★)",
      title: "Sắp xếp câu tìm vị trí ★ (並べ替え)",
      instruction: "Sắp xếp 4 mảnh câu vào ＿ ＿ ★ ＿ và chọn mảnh nằm ở vị trí ★:"
    },
    g3: {
      code: "問題3 • 接続",
      title: "Cách kết nối ngữ pháp (接続)",
      instruction: "Chọn hình thức chia / kết nối đúng đứng trước mẫu ngữ pháp:"
    },
    g4: {
      code: "問題4 • 意味・類義",
      title: "Phân biệt sắc thái & Nghĩa (意味・類義)",
      instruction: "Chọn đáp án đúng về sắc thái hoặc câu gần nghĩa nhất:"
    }
  };

  function filterQuizPool(modeId) {
    const lesson = getCurrentLesson();
    const range = quizRangeSelect.value;
    let pool = lesson.quiz || [];

    if (modeId === "teacher") {
      return pool.filter((q) => q.teacherForm);
    }

    if (modeId === "wrong") {
      return pool.filter((q) => state.wrongQuiz[q.id]);
    }

    pool = pool.filter((q) => inSelectedRange(q.wordId, range));

    if (modeId !== "mixed") {
      pool = pool.filter((q) => q.mondai === modeId);
    }
    return pool;
  }

  function renderQuizMenu() {
    const lesson = getCurrentLesson();
    const allQuiz = lesson.quiz || [];
    const teacherCount = allQuiz.filter((q) => q.teacherForm).length;
    const wrongCount = allQuiz.filter((q) => state.wrongQuiz[q.id]).length;

    const modes = [];
    if (teacherCount > 0) {
      modes.push({
        id: "teacher",
        featured: true,
        tag: lesson.isGrammar ? "⭐ CHUẨN FORM THẦY/CÔ (NGỮ PHÁP N3)" : "⭐ CHUẨN FORM THẦY CHO (411-440)",
        title: `Đề luyện tập chuẩn Form thầy/cô (${teacherCount} câu)`,
        desc: lesson.isGrammar
          ? "Trọn bộ 20 câu đúng form đề ngữ pháp thầy/cô giao (điền mẫu ngữ pháp, chia thể kết nối, hoàn thiện vế câu) kèm giải thích chi tiết."
          : "Đầy đủ các dạng câu hỏi giống hệt đề 411-440 thầy giao: điền từ tự/tha động từ, phân biệt chữ Hán (変える/換える/代える), đồng nghĩa và cách dùng từ."
      });
    }
    if (lesson.isGrammar) {
      modes.push(
        {
          id: "mixed",
          featured: teacherCount === 0,
          tag: "JLPT N3 • TỔNG HỢP NGỮ PHÁP",
          title: `Đề tổng hợp Ngữ pháp (${filterQuizPool("mixed").length} câu)`,
          desc: "Trộn đủ 4 dạng bài ngữ pháp JLPT N3 (Điền trống, Sắp xếp ★, Kết nối 接続, Phân biệt sắc thái) theo phạm vi bạn chọn."
        },
        {
          id: "g1",
          tag: MONDAI_META.g1.code,
          title: `${MONDAI_META.g1.title} (${filterQuizPool("g1").length} câu)`,
          desc: "Điền mẫu ngữ pháp hoặc vế câu thích hợp vào chỗ trống — đúng dạng ra đề của thầy/cô và đề thi thật JLPT N3."
        },
        {
          id: "g2",
          tag: MONDAI_META.g2.code,
          title: `${MONDAI_META.g2.title} (${filterQuizPool("g2").length} câu)`,
          desc: "Dạng bài sắp xếp câu tìm vị trí dấu sao ★ kinh điển trong kỳ thi JLPT N3."
        },
        {
          id: "g3",
          tag: MONDAI_META.g3.code,
          title: `${MONDAI_META.g3.title} (${filterQuizPool("g3").length} câu)`,
          desc: "Luyện ghi nhớ chắc chắn cách chia động từ / tính từ / danh từ đi trước từng mẫu câu (接続)."
        },
        {
          id: "g4",
          tag: MONDAI_META.g4.code,
          title: `${MONDAI_META.g4.title} (${filterQuizPool("g4").length} câu)`,
          desc: "Phân biệt các cặp mẫu ngữ pháp dễ nhầm (～ことにしている vs ～ことになっている, ～おかげで vs ～せいで...)."
        },
        {
          id: "wrong",
          tag: "ÔN TẬP THÔNG MINH (OFFLINE)",
          title: `Làm lại các câu từng sai (${wrongCount} câu)`,
          desc: "Tự động lưu lại các câu bạn làm sai để tập trung ôn đến khi làm đúng 100%."
        }
      );
    } else if (lesson.isKanji) {
      modes.push(
        {
          id: "mixed",
          featured: true,
          tag: "⭐ CHUẨN FORM THI JLPT N3 KANJI (文字)",
          title: `Đề tổng hợp JLPT N3 Kanji (${filterQuizPool("mixed").length} câu)`,
          desc: "Trộn đủ 2 dạng thi chính thức của JLPT N3 Kanji: 問題1 (漢字読み — Cách đọc Kanji) & 問題2 (表記 — Chọn chữ Hán đúng) phủ 100% 250 chữ."
        },
        {
          id: "m1",
          tag: MONDAI_META.m1.code,
          title: `${MONDAI_META.m1.title} (${filterQuizPool("m1").length} câu)`,
          desc: "Đọc đúng âm On / âm Kun / âm ngoại lệ của các từ ghép Kanji N3 (dạng thi 問題1 JLPT N3)."
        },
        {
          id: "m2",
          tag: MONDAI_META.m2.code,
          title: `${MONDAI_META.m2.title} (${filterQuizPool("m2").length} câu)`,
          desc: "Chọn chính xác Hán tự tương ứng với từ Hiragana (dạng thi 問題2 JLPT N3)."
        },
        {
          id: "wrong",
          tag: "ÔN TẬP THÔNG MINH (OFFLINE)",
          title: `Làm lại các câu từng sai (${wrongCount} câu)`,
          desc: "Tự động lưu lại các câu bạn làm sai để tập trung ôn đến khi làm đúng 100%."
        }
      );
    } else {
      modes.push(
        {
          id: "mixed",
          featured: teacherCount === 0,
          tag: "JLPT N3 • TỔNG HỢP 5 MONDAI",
          title: `Đề tổng hợp (${filterQuizPool("mixed").length} câu)`,
          desc: "Trộn đủ 5 dạng bài thi JLPT N3 (漢字読み, 表記, 文脈規定, 言い換え類義, 用法) theo phạm vi và số câu bạn chọn ở trên."
        },
        {
          id: "m1",
          tag: MONDAI_META.m1.code,
          title: `${MONDAI_META.m1.title} (${filterQuizPool("m1").length} câu)`,
          desc: "Luyện đọc chính xác âm Hiragana của các từ vựng Kanji trọng tâm JLPT N3."
        },
        {
          id: "m2",
          tag: MONDAI_META.m2.code,
          title: `${MONDAI_META.m2.title} (${filterQuizPool("m2").length} câu)`,
          desc: "Chọn Kanji đúng cho từ Hiragana & phân biệt cặp chữ Hán đồng âm (立つ/建つ, 変える/換える...)."
        },
        {
          id: "m3",
          tag: MONDAI_META.m3.code,
          title: `${MONDAI_META.m3.title} (${filterQuizPool("m3").length} câu)`,
          desc: "Điền từ vào chỗ trống theo ngữ cảnh, trọng tâm phân biệt Tự động từ 〈自〉, Tha động từ 〈他〉 & cụm từ cố định."
        },
        {
          id: "m4",
          tag: MONDAI_META.m4.code,
          title: `${MONDAI_META.m4.title} (${filterQuizPool("m4").length} câu)`,
          desc: "Tìm từ đồng nghĩa / gần nghĩa nhất chuẩn cấu trúc JLPT N3."
        },
        {
          id: "m5",
          tag: MONDAI_META.m5.code,
          title: `${MONDAI_META.m5.title} (${filterQuizPool("m5").length} câu)`,
          desc: "Chọn câu đặt đúng cách dùng của từ trong ngữ cảnh thực tế (giống đề thầy cho)."
        },
        {
          id: "wrong",
          tag: "ÔN TẬP THÔNG MINH (OFFLINE)",
          title: `Làm lại các câu từng sai (${wrongCount} câu)`,
          desc: "Tự động lưu lại các câu bạn làm sai để tập trung ôn đến khi làm đúng 100%."
        }
      );
    }

    quizModeGrid.innerHTML = modes
      .map(
        (m) => `
        <div class="quiz-mode-card ${m.featured ? "featured" : ""}">
          <div>
            <div class="quiz-mode-tag">${m.tag}</div>
            <div class="quiz-mode-title">${m.title}</div>
            <p class="quiz-mode-desc">${m.desc}</p>
          </div>
          <button class="btn ${m.featured ? "btn-primary" : "btn-secondary"} start-quiz-btn" data-mode="${m.id}">
            Bắt đầu làm bài →
          </button>
        </div>
      `
      )
      .join("");
  }

  quizRangeSelect.addEventListener("change", renderQuizMenu);

  // Active Quiz Session
  let activeQuiz = null;

  quizModeGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".start-quiz-btn");
    if (!btn) return;
    const modeId = btn.dataset.mode;
    let pool = filterQuizPool(modeId);

    if (!pool.length) {
      alert(
        modeId === "wrong"
          ? "Tuyệt vời! Hiện tại không có câu nào làm sai cần ôn lại."
          : "Không có câu hỏi nào trong phạm vi bạn chọn. Hãy đổi phạm vi sang Toàn bộ bài (411~510)."
      );
      return;
    }

    if (quizOrderSelect.value === "shuffle") {
      pool = shuffleArray(pool);
    }

    const limitVal = quizCountSelect.value;
    if (limitVal !== "all" && modeId !== "teacher") {
      const n = Number(limitVal);
      if (n > 0 && pool.length > n) {
        pool = pool.slice(0, n);
      }
    }

    activeQuiz = {
      modeId,
      style: quizModeStyle.value, // "instant" | "exam"
      questions: pool,
      index: 0,
      answers: {}, // { qIndex: optionIndex }
      finished: false
    };

    quizMenu.style.display = "none";
    quizRunner.style.display = "block";
    renderQuizRunner();
  });

  function renderQuizRunner() {
    if (!activeQuiz) return;

    if (activeQuiz.finished) {
      renderQuizResult();
      return;
    }

    const q = activeQuiz.questions[activeQuiz.index];
    const total = activeQuiz.questions.length;
    const meta = MONDAI_META[q.mondai] || MONDAI_META.m3;
    const chosen = activeQuiz.answers[activeQuiz.index];
    const isAnswered = chosen !== undefined;
    const showFeedback = activeQuiz.style === "instant" && isAnswered;
    const pct = Math.round(((activeQuiz.index + 1) / total) * 100);

    const optionsHTML = q.options
      .map((opt, idx) => {
        let cls = "";
        if (showFeedback) {
          if (idx === q.answer) cls = "correct";
          else if (idx === chosen) cls = "wrong";
        } else if (chosen === idx) {
          cls = "selected";
        }
        const disabled = showFeedback ? "disabled" : "";
        return `
          <button class="option-btn ${cls}" data-opt="${idx}" ${disabled}>
            <span class="opt-num">${idx + 1}</span>
            <span>${renderRuby(opt)}</span>
          </button>
        `;
      })
      .join("");

    const answeredCount = Object.keys(activeQuiz.answers).length;

    quizRunner.innerHTML = `
      <div class="quiz-topbar">
        <div>
          <strong>Câu ${activeQuiz.index + 1} / ${total}</strong>
          <span style="color:var(--text-muted); font-size:0.86rem; margin-left:8px;">
            (${activeQuiz.style === "instant" ? "Chế độ Luyện tập" : `Chế độ Thi thử • Đã chọn ${answeredCount}/${total}`})
          </span>
        </div>
        <button id="exitQuizBtn" class="mini-btn">✕ Thoát ra menu</button>
      </div>

      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="question-box">
        <div class="q-mondai-label">${meta.code} — ${meta.instruction}</div>
        <div class="q-prompt">${q.mondai === "m1" ? q.prompt : renderRuby(q.prompt)}</div>
      </div>

      <div class="options-list">${optionsHTML}</div>

      ${
        showFeedback
          ? `<div class="explanation-box">
              <strong>${chosen === q.answer ? "✅ Chính xác!" : `❌ Chưa đúng — Đáp án đúng là (${q.answer + 1}) ${renderRuby(q.options[q.answer])}`}</strong>
              <div style="margin-top:4px;">${q.explanation}</div>
            </div>`
          : ""
      }

      <div class="quiz-footer">
        <button id="quizPrevBtn" class="btn btn-secondary" ${activeQuiz.index === 0 ? "disabled" : ""}>← Câu trước</button>
        <div style="display:flex; gap:8px;">
          ${
            activeQuiz.index < total - 1
              ? `<button id="quizNextBtn" class="btn btn-primary">Câu tiếp theo →</button>`
              : `<button id="quizFinishBtn" class="btn btn-primary">Nộp bài & Xem kết quả ✓</button>`
          }
          ${
            activeQuiz.style === "exam" && activeQuiz.index < total - 1
              ? `<button id="quizSubmitEarlyBtn" class="btn btn-accent">Nộp bài ngay</button>`
              : ""
          }
        </div>
      </div>
    `;
  }

  function finalizeQuiz() {
    activeQuiz.finished = true;
    // Update wrongQuiz tracker
    activeQuiz.questions.forEach((q, idx) => {
      const chosen = activeQuiz.answers[idx];
      if (chosen === q.answer) {
        delete state.wrongQuiz[q.id];
      } else {
        state.wrongQuiz[q.id] = true;
      }
    });
    saveState();
    renderQuizResult();
  }

  function renderQuizResult() {
    const total = activeQuiz.questions.length;
    let correct = 0;
    activeQuiz.questions.forEach((q, idx) => {
      if (activeQuiz.answers[idx] === q.answer) correct++;
    });
    const pct = Math.round((correct / total) * 100);

    const reviewHTML = activeQuiz.questions
      .map((q, idx) => {
        const chosen = activeQuiz.answers[idx];
        const isOk = chosen === q.answer;
        const meta = MONDAI_META[q.mondai] || MONDAI_META.m3;
        return `
          <div class="review-item ${isOk ? "is-ok" : "is-err"}">
            <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:4px;">
              <span class="q-mondai-label" style="margin:0;">Câu ${idx + 1} • ${meta.code}</span>
              <strong style="color:${isOk ? "var(--ok)" : "var(--err)"};">${isOk ? "✓ Đúng" : "✕ Sai"}</strong>
            </div>
            <div class="example-jp" style="font-weight:700;">${q.mondai === "m1" ? q.prompt : renderRuby(q.prompt)}</div>
            <div style="font-size:0.9rem; margin-top:6px;">
              <span>Bạn chọn: <strong>${chosen !== undefined ? renderRuby(q.options[chosen]) : "(Bỏ trống)"}</strong></span>
              ${!isOk ? ` • <span style="color:var(--ok);">Đáp án đúng: <strong>${renderRuby(q.options[q.answer])}</strong></span>` : ""}
            </div>
            <div style="font-size:0.87rem; color:var(--text-muted); margin-top:4px;">💡 ${q.explanation}</div>
          </div>
        `;
      })
      .join("");

    quizRunner.innerHTML = `
      <div class="result-banner">
        <div style="font-size:0.9rem; font-weight:700; color:var(--text-muted);">KẾT QUẢ BÀI LUYỆN TẬP</div>
        <div class="result-score">${correct} / ${total} (${pct}%)</div>
        <div style="margin:8px 0 16px; color:var(--text-muted);">
          ${pct >= 85 ? "🎉 Xuất sắc! Bạn đã nắm rất chắc phần từ vựng này." : pct >= 60 ? "👍 Khá tốt! Hãy xem lại các câu sai bên dưới nhé." : "💪 Cố lên! Các câu sai đã được tự động lưu vào mục Ôn tập câu sai."}
        </div>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <button id="retryQuizBtn" class="btn btn-primary">🔄 Làm lại đề này</button>
          <button id="backToMenuBtn" class="btn btn-secondary">← Về danh sách đề</button>
        </div>
      </div>

      <h3 style="margin:0 0 12px;">Chi tiết đáp án & Giải thích:</h3>
      ${reviewHTML}
    `;
  }

  quizRunner.addEventListener("click", (e) => {
    if (!activeQuiz) return;

    const optBtn = e.target.closest(".option-btn");
    if (optBtn) {
      const optIdx = Number(optBtn.dataset.opt);
      activeQuiz.answers[activeQuiz.index] = optIdx;
      const q = activeQuiz.questions[activeQuiz.index];
      if (activeQuiz.style === "instant") {
        if (optIdx === q.answer) delete state.wrongQuiz[q.id];
        else state.wrongQuiz[q.id] = true;
        saveState();
      }
      renderQuizRunner();
      return;
    }

    if (e.target.id === "quizPrevBtn" && activeQuiz.index > 0) {
      activeQuiz.index--;
      renderQuizRunner();
      return;
    }

    if (e.target.id === "quizNextBtn" && activeQuiz.index < activeQuiz.questions.length - 1) {
      activeQuiz.index++;
      renderQuizRunner();
      return;
    }

    if (e.target.id === "quizFinishBtn" || e.target.id === "quizSubmitEarlyBtn") {
      finalizeQuiz();
      return;
    }

    if (e.target.id === "exitQuizBtn" || e.target.id === "backToMenuBtn") {
      activeQuiz = null;
      quizRunner.style.display = "none";
      quizMenu.style.display = "block";
      renderQuizMenu();
      return;
    }

    if (e.target.id === "retryQuizBtn") {
      activeQuiz.index = 0;
      activeQuiz.answers = {};
      activeQuiz.finished = false;
      if (quizOrderSelect.value === "shuffle") {
        activeQuiz.questions = shuffleArray(activeQuiz.questions);
      }
      renderQuizRunner();
    }
  });

  // =========================================================================
  // OFFLINE SERVICE WORKER & NETWORK INDICATOR
  // =========================================================================
  function updateOnlineBadge() {
    if (navigator.onLine) {
      offlineStatusText.textContent = "100% Offline Ready • JLPT N3";
    } else {
      offlineStatusText.textContent = "Đang dùng Offline (Không cần mạng) • JLPT N3";
    }
  }
  window.addEventListener("online", updateOnlineBadge);
  window.addEventListener("offline", updateOnlineBadge);
  updateOnlineBadge();

  if ("serviceWorker" in navigator && (location.protocol === "http:" || location.protocol === "https:")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  function renderAll() {
    renderVocabList();
    renderExamplesTab();
    renderQuizMenu();
  }

  initLessons();
  applyPrefs();
  renderAll();
})();
