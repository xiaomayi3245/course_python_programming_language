/* =========================================================
   Python 教學線上教材互動邏輯 (app.js)
   ========================================================= */

(function () {
  const { units, quiz } = window.COURSE_DATA;

  // State
  let currentIndex = 0;
  let fontScale = parseFloat(localStorage.getItem("py_course_font_scale") || "1");
  let visitedIds = new Set(JSON.parse(localStorage.getItem("py_course_visited") || '["overview"]'));
  let quizAnswers = {};
  let quizSubmitted = false;

  // DOM References
  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");
  const sidebarNav = document.getElementById("sidebarNav");
  const mainContent = document.getElementById("mainContent");
  const topbarBadge = document.getElementById("topbarBadge");
  const topbarTitle = document.getElementById("topbarTitle");
  const prevUnitBtn = document.getElementById("prevUnitBtn");
  const nextUnitBtn = document.getElementById("nextUnitBtn");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const progressBar = document.getElementById("progressBar");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const toastEl = document.getElementById("toast");

  // ================= UTILITY: TOAST =================
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  // ================= FONT SCALE =================
  function applyFontScale() {
    fontScale = Math.min(1.25, Math.max(0.85, Math.round(fontScale * 100) / 100));
    document.documentElement.style.setProperty("--font-scale", String(fontScale));
    localStorage.setItem("py_course_font_scale", String(fontScale));
  }

  document.getElementById("fontDecBtn").addEventListener("click", () => {
    fontScale -= 0.08;
    applyFontScale();
  });
  document.getElementById("fontResetBtn").addEventListener("click", () => {
    fontScale = 1;
    applyFontScale();
  });
  document.getElementById("fontIncBtn").addEventListener("click", () => {
    fontScale += 0.08;
    applyFontScale();
  });

  // ================= MOBILE DRAWER =================
  function openSidebar() {
    sidebar.classList.add("open");
    sidebarBackdrop.classList.add("show");
  }
  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.remove("show");
  }

  document.getElementById("openSidebarBtn").addEventListener("click", openSidebar);
  document.getElementById("closeSidebarBtn").addEventListener("click", closeSidebar);
  sidebarBackdrop.addEventListener("click", closeSidebar);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSidebar();
      searchResults.hidden = true;
    }
  });

  // ================= SIDEBAR RENDER =================
  function renderSidebar() {
    let html = "";
    let lastSection = "";

    units.forEach((u, idx) => {
      if (u.section !== lastSection) {
        html += `<div class="nav-section-label">${u.section}</div>`;
        lastSection = u.section;
      }
      const isActive = idx === currentIndex;
      const isVisited = visitedIds.has(u.id);
      html += `
        <button class="nav-item ${isActive ? "active" : ""} ${isVisited ? "visited" : ""}" data-index="${idx}">
          <span class="nav-item-num">${u.num}</span>
          <span class="nav-item-body">
            <span class="nav-item-title">${u.shortTitle}</span>
            <span class="nav-item-date">${u.date}</span>
          </span>
          <span class="nav-item-check" title="已閱讀">✓</span>
        </button>
      `;
    });

    sidebarNav.innerHTML = html;

    sidebarNav.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index, 10);
        navigateTo(idx);
        closeSidebar();
      });
    });

    updateProgress();
  }

  function updateProgress() {
    const count = visitedIds.size;
    const total = units.length;
    const pct = Math.round((count / total) * 100);
    progressText.textContent = `${count} / ${total} 單元`;
    progressFill.style.width = `${pct}%`;
    progressBar.setAttribute("aria-valuenow", String(pct));
  }

  // ================= SYNTAX HIGHLIGHTER (LIGHTWEIGHT PYTHON) =================
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightPython(rawCode) {
    const keywords = new Set([
      "import", "from", "as", "def", "return", "if", "elif", "else",
      "for", "in", "while", "try", "except", "raise", "with", "continue",
      "break", "pass", "and", "or", "not", "is", "None", "True", "False", "lambda"
    ]);
    const builtins = new Set([
      "open", "print", "range", "len", "int", "float", "str", "sum",
      "max", "min", "enumerate", "next", "FileNotFoundError", "ValueError", "Exception"
    ]);

    // Tokenize comments, strings, numbers, identifiers safely in one pass
    const tokenRegex = /(#.*$)|(f?'''[\s\S]*?'''|f?"""[\s\S]*?"""|f?'(?:\\.|[^'\\])*'|f?"(?:\\.|[^"\\])*")|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/gm;

    let result = "";
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(rawCode)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(rawCode.slice(lastIndex, match.index));
      }

      if (match[1]) {
        result += `<span class="tok-com">${escapeHtml(match[1])}</span>`;
      } else if (match[2]) {
        result += `<span class="tok-str">${escapeHtml(match[2])}</span>`;
      } else if (match[3]) {
        result += `<span class="tok-num">${escapeHtml(match[3])}</span>`;
      } else if (match[4]) {
        const word = match[4];
        if (keywords.has(word)) {
          result += `<span class="tok-kw">${word}</span>`;
        } else if (builtins.has(word)) {
          result += `<span class="tok-bi">${word}</span>`;
        } else {
          result += word;
        }
      }
      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < rawCode.length) {
      result += escapeHtml(rawCode.slice(lastIndex));
    }
    return result;
  }

  // ================= RENDER CURRENT UNIT =================
  function renderUnit() {
    const unit = units[currentIndex];
    visitedIds.add(unit.id);
    localStorage.setItem("py_course_visited", JSON.stringify([...visitedIds]));

    // Update Topbar
    topbarBadge.textContent = unit.badge;
    topbarTitle.textContent = unit.title;
    prevUnitBtn.disabled = currentIndex === 0;
    nextUnitBtn.disabled = currentIndex === units.length - 1;

    // Build Main HTML
    const prevUnit = currentIndex > 0 ? units[currentIndex - 1] : null;
    const nextUnit = currentIndex < units.length - 1 ? units[currentIndex + 1] : null;

    mainContent.innerHTML = `
      <div class="unit-hero">
        <div class="hero-meta">
          <span class="hero-pill">${unit.badge}</span>
          <span class="hero-pill">📅 ${unit.date}</span>
        </div>
        <h2>${unit.title}</h2>
        <p>${unit.subtitle}</p>
      </div>
      ${unit.html}
      <div class="unit-bottom-nav">
        ${prevUnit
          ? `<button class="nav-pill-btn" data-goto="${prevUnit.id}">← 上一單元：${prevUnit.shortTitle}</button>`
          : `<span></span>`}
        ${nextUnit
          ? `<button class="nav-pill-btn primary" data-goto="${nextUnit.id}">下一單元：${nextUnit.shortTitle} →</button>`
          : `<button class="nav-pill-btn primary" data-goto="overview">回到課程總覽 ↻</button>`}
      </div>
    `;

    // Apply syntax highlighting to Python code blocks
    mainContent.querySelectorAll('.code-block[data-lang="python"] pre code').forEach((codeEl) => {
      const raw = codeEl.textContent;
      codeEl.dataset.raw = raw;
      codeEl.innerHTML = highlightPython(raw);
    });

    // Attach Copy & Toggle Output buttons
    mainContent.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const block = btn.closest(".code-block");
        const codeEl = block.querySelector("pre code");
        const text = codeEl.dataset.raw || codeEl.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast("✅ 已複製程式碼到剪貼簿！"));
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
          showToast("✅ 已複製程式碼！");
        }
      });
    });

    mainContent.querySelectorAll(".toggle-output-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const block = btn.closest(".code-block");
        const out = block.querySelector(".code-output");
        if (out) {
          const isOpen = out.classList.toggle("open");
          btn.textContent = isOpen ? "隱藏輸出" : "查看輸出範例";
        }
      });
    });

    // Attach data-goto navigation cards & bottom buttons
    mainContent.querySelectorAll("[data-goto]").forEach((el) => {
      el.addEventListener("click", () => {
        const targetId = el.dataset.goto;
        const targetIdx = units.findIndex((u) => u.id === targetId);
        if (targetIdx !== -1) navigateTo(targetIdx);
      });
    });

    // Attach Tabs
    mainContent.querySelectorAll(".tabs-bar").forEach((bar) => {
      const section = bar.closest(".content-section");
      bar.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tabId = btn.dataset.tab;
          bar.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          section.querySelectorAll(".tab-panel").forEach((panel) => {
            panel.classList.toggle("active", panel.dataset.panel === tabId);
          });
        });
      });
    });

    // Unit-specific interactive widgets
    if (unit.id === "file-io") initEncodingLab();
    if (unit.id === "practice") {
      initGradeSimulator();
      initQuiz();
    }

    renderSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", `#${unit.id}`);
  }

  function navigateTo(index) {
    if (index < 0 || index >= units.length) return;
    currentIndex = index;
    renderUnit();
  }

  prevUnitBtn.addEventListener("click", () => navigateTo(currentIndex - 1));
  nextUnitBtn.addEventListener("click", () => navigateTo(currentIndex + 1));

  // ================= UNIT 1: ENCODING LAB =================
  function initEncodingLab() {
    const btn = document.getElementById("encTestBtn");
    const writeSel = document.getElementById("encWrite");
    const readSel = document.getElementById("encRead");
    const resEl = document.getElementById("encResult");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const w = writeSel.value;
      const r = readSel.value;
      if (w === "utf-8" && r === "utf-8") {
        resEl.className = "callout tip";
        resEl.innerHTML = `<strong>✅ 編碼一致（UTF-8 → UTF-8）</strong>讀取結果：<code>python程式</code>。中文字「程」「式」各佔 3 bytes，跨平台完全正常！`;
      } else if (w === "big5" && r === "big5") {
        resEl.className = "callout";
        resEl.innerHTML = `<strong>⚠️ 編碼一致但僅限繁中 Windows（Big5 → Big5）</strong>讀取結果：<code>python程式</code>。雖然在同台 Windows 電腦能正常顯示，但傳到 macOS、Linux 或網頁伺服器時非常容易亂碼。`;
      } else if (w === "big5" && r === "utf-8") {
        resEl.className = "callout warn";
        resEl.innerHTML = `<strong>❌ 觸發 UnicodeDecodeError！</strong>用 Big5 存檔的 <code>big5.txt</code> 若改用 <code>encoding='utf-8'</code> 讀取，Python 會直接報錯：<code>UnicodeDecodeError: 'utf-8' codec can't decode byte 0xb5...</code>`;
      } else {
        resEl.className = "callout warn";
        resEl.innerHTML = `<strong>❌ 出現中文亂碼（UTF-8 → Big5）</strong>讀取結果：<code>python蝔?</code>。這就是大家用 Excel 或舊記事本直接點開 UTF-8 檔案時看到「亂碼」的原因！`;
      }
    });
  }

  // ================= UNIT 7: GRADE SIMULATOR =================
  function initGradeSimulator() {
    const runBtn = document.getElementById("runSimBtn");
    const csvOut = document.getElementById("simCsvOut");
    const reportOut = document.getElementById("simReportOut");
    if (!runBtn) return;

    const surnames = ["Chen", "Lin", "Huang", "Chang", "Lee", "Wang", "Wu", "Liu", "Tsai", "Yang"];
    const names = ["Eric", "Marry", "Alex", "Hellen", "Tony", "Jane", "Tom", "Rose", "Lisa", "Jhon"];

    function randInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function runSim() {
      const count = Math.min(500, Math.max(5, parseInt(document.getElementById("simCount").value, 10) || 100));
      const w1 = parseFloat(document.getElementById("simW1").value) || 0;
      const w2 = parseFloat(document.getElementById("simW2").value) || 0;
      const w3 = parseFloat(document.getElementById("simW3").value) || 0;

      const records = [];
      const csvLines = ["sno,fullname,midterm,finalterm,work"];

      for (let i = 1; i <= count; i++) {
        const sno = `S${String(i).padStart(3, "0")}`;
        const fullname = `${surnames[randInt(0, surnames.length - 1)]} ${names[randInt(0, names.length - 1)]}`;
        const midterm = randInt(45, 100);
        const finalterm = randInt(45, 100);
        const work = randInt(60, 100);
        const total = midterm * w1 + finalterm * w2 + work * w3;

        records.push({ sno, fullname, midterm, finalterm, work, total });
        if (i <= 12) {
          csvLines.push(`${sno},${fullname},${midterm},${finalterm},${work}`);
        }
      }
      if (count > 12) {
        csvLines.push(`... (其餘 ${count - 12} 筆資料略)`);
      }

      const avgMid = records.reduce((s, r) => s + r.midterm, 0) / count;
      const avgFin = records.reduce((s, r) => s + r.finalterm, 0) / count;
      const avgWork = records.reduce((s, r) => s + r.work, 0) / count;
      const avgTotal = records.reduce((s, r) => s + r.total, 0) / count;
      const top = records.reduce((best, r) => (r.total > best.total ? r : best), records[0]);

      csvOut.textContent = csvLines.join("\n");
      reportOut.textContent = [
        "===== Class Semester Grade Report =====",
        `Student Number: ${count}`,
        `Avg. Midterm: ${avgMid.toFixed(2)}`,
        `Avg. Finalterm: ${avgFin.toFixed(2)}`,
        `Avg. Work: ${avgWork.toFixed(2)}`,
        `Avg. Total: ${avgTotal.toFixed(2)}`,
        `Top Grade Student: ${top.fullname} (${top.sno}) - ${top.total.toFixed(2)}`,
        "======================================="
      ].join("\n");
    }

    runBtn.addEventListener("click", () => {
      runSim();
      showToast("✅ 已模擬產生 scores.csv 與 report.txt！");
    });

    // Run once on load so students immediately see realistic output
    runSim();
  }

  // ================= UNIT 7: QUIZ =================
  function initQuiz() {
    const container = document.getElementById("quizContainer");
    const scoreTag = document.getElementById("quizScoreTag");
    const submitBtn = document.getElementById("submitQuizBtn");
    const resetBtn = document.getElementById("resetQuizBtn");
    if (!container) return;

    function renderQuiz() {
      let html = "";
      quiz.forEach((item, qIdx) => {
        const chosen = quizAnswers[qIdx];
        html += `<div class="quiz-item">
          <p class="quiz-q">${item.q}</p>
          <div class="quiz-options">`;

        item.options.forEach((opt, oIdx) => {
          let cls = "quiz-opt";
          if (!quizSubmitted) {
            if (chosen === oIdx) cls += " selected";
          } else {
            if (oIdx === item.answer) cls += " correct";
            else if (chosen === oIdx && chosen !== item.answer) cls += " wrong";
          }
          const letter = String.fromCharCode(65 + oIdx);
          html += `<button class="${cls}" data-q="${qIdx}" data-o="${oIdx}" ${quizSubmitted ? "disabled" : ""}><strong>${letter}.</strong> ${escapeHtml(opt)}</button>`;
        });

        html += `</div>`;
        if (quizSubmitted) {
          const isRight = chosen === item.answer;
          html += `<div class="quiz-explain"><strong>${isRight ? "✅ 答對了！" : "❌ 再複習一下："}</strong> ${item.explain}</div>`;
        }
        html += `</div>`;
      });

      container.innerHTML = html;

      if (!quizSubmitted) {
        container.querySelectorAll(".quiz-opt").forEach((btn) => {
          btn.addEventListener("click", () => {
            const qIdx = parseInt(btn.dataset.q, 10);
            const oIdx = parseInt(btn.dataset.o, 10);
            quizAnswers[qIdx] = oIdx;
            renderQuiz();
          });
        });
      }
    }

    submitBtn.addEventListener("click", () => {
      if (Object.keys(quizAnswers).length < quiz.length) {
        showToast("⚠️ 還有題目尚未作答，請先全部勾選！");
        return;
      }
      quizSubmitted = true;
      let correctCount = 0;
      quiz.forEach((item, idx) => {
        if (quizAnswers[idx] === item.answer) correctCount++;
      });
      const score = Math.round((correctCount / quiz.length) * 100);
      scoreTag.textContent = `得分：${score} 分（答對 ${correctCount} / ${quiz.length} 題）`;
      renderQuiz();
      showToast(`🎉 批改完成！你的成績是 ${score} 分`);
    });

    resetBtn.addEventListener("click", () => {
      quizAnswers = {};
      quizSubmitted = false;
      scoreTag.textContent = "尚未作答";
      renderQuiz();
    });

    renderQuiz();
  }

  // ================= TOPBAR SEARCH =================
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      return;
    }

    const matches = units.filter((u) => {
      const hay = `${u.title} ${u.subtitle} ${u.keywords.join(" ")} ${u.html}`.toLowerCase();
      return hay.includes(q);
    });

    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="search-result-item"><div class="search-result-title">找不到相關內容</div><div class="search-result-snippet">試試看搜尋：open, utf-8, try, def, import, csv, lambda</div></div>`;
    } else {
      searchResults.innerHTML = matches
        .map(
          (u) => `
          <button class="search-result-item" data-id="${u.id}">
            <div class="search-result-title">${u.badge} · ${u.title}</div>
            <div class="search-result-snippet">${u.subtitle}</div>
          </button>`
        )
        .join("");

      searchResults.querySelectorAll(".search-result-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = units.findIndex((u) => u.id === btn.dataset.id);
          if (idx !== -1) navigateTo(idx);
          searchResults.hidden = true;
          searchInput.value = "";
        });
      });
    }
    searchResults.hidden = false;
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
      searchResults.hidden = true;
    }
  });

  // ================= INIT =================
  applyFontScale();
  const initialHash = window.location.hash.replace("#", "");
  const hashIdx = units.findIndex((u) => u.id === initialHash);
  if (hashIdx !== -1) currentIndex = hashIdx;
  renderUnit();
})();
