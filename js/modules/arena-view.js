/* ==========================================================================
   Module: Đấu Trường Biện Chứng
   Quiz, policy scenarios, flashcards and thinking compass
   ========================================================================== */

window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Views = window.TrietHoc.Views || {};

(function () {
  let activeTab = 'quiz';

  // Quiz state
  let quizMode = 'all'; // 'all' | 'lop10' | 'daihoc'
  let quizPool = [];
  let quizIdx = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let quizSelected = -1;
  let quizFinished = false;
  let quizXpEarned = 0;

  // Dilemma state
  let activeDilemmaIdx = 0;
  let dilemmaPick = null;

  // Flashcard state
  let cardIdx = 0;
  let cardFlipped = false;

  // Statesman Compass state
  let compassIdx = 0;
  let compassScores = { mat: 0, dia: 0 };

  function ic(name, size) {
    return window.TrietHoc.Icons ? window.TrietHoc.Icons.svg(name, size || 15) : '';
  }

  function renderCompassTab() {
    const qs = window.TrietHoc.Data.COMPASS_QUESTIONS;
    if (compassIdx < qs.length) {
      const item = qs[compassIdx];
      return `
        <div class="lab-stage" style="max-width:780px;margin:0 auto;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem;flex-wrap:wrap;gap:0.5rem;">
            <span class="tag tag-gold">Tình huống ${compassIdx + 1} / ${qs.length}</span>
            <span style="font-size:0.8rem;color:var(--ink-muted);">Bài tập suy ngẫm, không phải bài đánh giá năng lực.</span>
          </div>
          <h3 style="margin:0 0 1.25rem;font-size:1.22rem;line-height:1.45;">${item.q}</h3>
          <button class="quiz-option" data-compass-pick="a">
            <span class="option-letter">A</span>
            <span>${item.a.text}</span>
          </button>
          <button class="quiz-option" data-compass-pick="b">
            <span class="option-letter">B</span>
            <span>${item.b.text}</span>
          </button>
        </div>
      `;
    }

    const matPct = Math.round(((compassScores.mat + 3) / 6) * 100);
    const diaPct = Math.round(((compassScores.dia + 3) / 6) * 100);
    let profileTitle = 'Chú trọng bằng chứng và đối thoại';
    let profileMsg = 'Bạn thường dựa vào bằng chứng, cân nhắc nhiều góc nhìn và tìm phương án phục vụ lợi ích chung.';
    if (matPct < 50 && diaPct >= 50) {
      profileTitle = 'Chú trọng lý tưởng và đối thoại';
      profileMsg = 'Bạn thường cân nhắc nhiều ý kiến. Hãy kiểm tra thêm các điều kiện kinh tế và xã hội để đánh giá phương án có khả thi không.';
    } else if (matPct >= 50 && diaPct < 50) {
      profileTitle = 'Chú trọng bằng chứng';
      profileMsg = 'Bạn rất tôn trọng sự thật khách quan — phẩm chất đáng quý của người làm luật và quản trị. Hãy rèn thêm quan điểm lịch sử – cụ thể và tìm hạt nhân hợp lý trong các ý kiến phản biện.';
    } else if (matPct < 50 && diaPct < 50) {
      profileTitle = 'Tân Binh';
      profileMsg = 'Hãy thử đọc một bài học, tìm bằng chứng cho từng phương án và so sánh các góc nhìn trước khi làm lại.';
    }

    return `
      <div class="lab-stage" style="max-width:780px;margin:0 auto;">
        <div class="section-kicker">Kết quả la bàn tư duy</div>
        <h2 style="margin:0.2rem 0 0.7rem;color:var(--crimson-700);">${profileTitle}</h2>
        <p style="font-size:0.94rem;">${profileMsg}</p>
        <div class="grid-2" style="margin:1.25rem 0;">
          <div class="card" style="background:var(--bg-canvas);">
            <div class="meter-head"><span>Chú trọng bằng chứng</span><strong>${matPct}%</strong></div>
            <div class="meter-track"><div class="meter-fill" style="width:${matPct}%;background:var(--crimson-700);"></div></div>
          </div>
          <div class="card" style="background:var(--bg-canvas);">
            <div class="meter-head"><span>Cân nhắc nhiều góc nhìn</span><strong>${diaPct}%</strong></div>
            <div class="meter-track"><div class="meter-fill" style="width:${diaPct}%;background:var(--gold-600);"></div></div>
          </div>
        </div>
        <button class="btn btn-secondary" id="resetCompassBtn">${ic('refresh', 14)} Làm lại</button>
      </div>
    `;
  }

  function startQuiz(mode) {
    quizMode = mode || 'all';
    const all = window.TrietHoc.Data.QUIZZES;
    const list = quizMode === 'all' ? all.slice() : all.filter((q) => q.difficulty === quizMode);
    // Deterministic shuffle
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    quizPool = list.slice(0, Math.min(10, list.length));
    quizIdx = 0;
    quizScore = 0;
    quizAnswered = false;
    quizSelected = -1;
    quizFinished = false;
    quizXpEarned = 0;
  }

  // Keep stored attempt modes stable; only the display labels have changed.
  const quizModeLabels = new Map([
    ['all', 'Tổng hợp'],
    ['lop10', 'Cơ bản'],
    ['daihoc', 'Chuyên sâu']
  ]);

  function renderQuizTab() {
    if (!quizPool.length) startQuiz(quizMode);
    const history = window.TrietHoc.Store.state.quizHistory || [];

    if (quizFinished) {
      const pct = Math.round((quizScore / quizPool.length) * 100);
      let badge = 'Hãy đọc lại phần giải thích cho những câu chưa đúng.';
      if (pct >= 90) badge = 'Bạn đã trả lời đúng hầu hết các câu.';
      else if (pct >= 70) badge = 'Bạn đã nắm được phần lớn nội dung.';
      else if (pct >= 50) badge = 'Hãy ôn lại những câu bạn còn phân vân.';

      return `
        <div class="lab-stage" style="max-width:700px;margin:0 auto;text-align:center;">
          <div class="section-kicker">Kết quả bài luyện tập</div>
          <h2 style="font-size:2.4rem;margin:0.3rem 0;color:var(--crimson-700);">${quizScore} / ${quizPool.length} (${pct}%)</h2>
          <p style="font-size:1.05rem;font-weight:700;margin-bottom:0.5rem;">${badge}</p>
          <p style="color:var(--ink-secondary);margin-bottom:1.5rem;">Bạn nhận được <strong>+${quizXpEarned} điểm kinh nghiệm</strong>. Kết quả được lưu trong trình duyệt này.</p>
          <div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;">
            <button class="btn btn-primary" id="retryQuizBtn">Làm bộ câu hỏi mới</button>
            <button class="btn btn-secondary" data-quiz-mode="daihoc">Luyện mức chuyên sâu</button>
          </div>
        </div>
      `;
    }

    const q = quizPool[quizIdx];
    return `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:1rem;">
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          ${Array.from(quizModeLabels, ([mode, label]) => `
            <button class="tab-btn ${quizMode === mode ? 'active' : ''}" data-quiz-mode="${mode}">${label}</button>
          `).join('')}
        </div>
        <span class="tag tag-gold" style="font-family:var(--font-mono);">Câu ${quizIdx + 1}/${quizPool.length} • Điểm: ${quizScore}</span>
      </div>

      <div class="lab-stage" style="max-width:800px;margin:0 auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
          <span class="tag ${q.difficulty === 'daihoc' ? 'tag-crimson' : 'tag-sapphire'}">${quizModeLabels.get(q.difficulty)}</span>
          <span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--ink-muted);">${q.id}</span>
        </div>
        <h3 style="margin:0 0 1.25rem;font-size:1.2rem;line-height:1.45;">${q.q}</h3>

        <div>
          ${q.options.map((opt, idx) => {
            let cls = 'quiz-option';
            if (quizAnswered) {
              if (idx === q.ans) cls += ' correct';
              else if (idx === quizSelected) cls += ' wrong';
            }
            return `
              <button class="${cls}" data-q-opt="${idx}" ${quizAnswered ? 'disabled' : ''}>
                <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                <span>${opt}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${quizAnswered ? `
          <div class="callout ${quizSelected === q.ans ? 'callout-statesman' : 'callout-uni'}" style="margin-top:1rem;">
            <div class="callout-label">${quizSelected === q.ans ? '✓ Đúng' : '✕ Chưa đúng'}</div>
            <p style="margin:0;font-size:0.9rem;">${q.exp}</p>
          </div>
          <div style="display:flex;justify-content:flex-end;margin-top:1rem;">
            <button class="btn btn-primary" id="nextQuizBtn">${quizIdx + 1 < quizPool.length ? 'Câu tiếp theo →' : 'Xem kết quả cuối →'}</button>
          </div>
        ` : ''}
      </div>

      ${history.length ? `
        <div class="card" style="max-width:800px;margin:1.25rem auto 0;">
          <div class="section-kicker">Các lượt làm bài gần đây</div>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.5rem;">
            ${history.slice(0, 6).map((h) => `
              <span class="tag" style="font-family:var(--font-mono);">${h.score}/${h.total} (${Math.round((h.score / h.total) * 100)}%) · ${quizModeLabels.get(h.mode) || 'Bài luyện tập'}</span>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;
  }

  function renderDilemmaTab() {
    const dilemmas = window.TrietHoc.Data.DILEMMAS;
    const d = dilemmas[activeDilemmaIdx] || dilemmas[0];
    const savedChoiceId = window.TrietHoc.Store.state.progress.completedDilemmas[d.id];
    const currentPickId = dilemmaPick || savedChoiceId || null;
    const pickedObj = currentPickId ? d.choices.find((c) => c.id === currentPickId) : null;

    return `
      <div class="tabs" style="margin-bottom:1.1rem;">
        ${dilemmas.map((item, i) => {
          const done = !!window.TrietHoc.Store.state.progress.completedDilemmas[item.id];
          return `<button class="tab-btn ${activeDilemmaIdx === i ? 'active' : ''}" data-dil-idx="${i}">${done ? '✓ ' : ''}Hồ sơ #0${i + 1}</button>`;
        }).join('')}
      </div>

      <div class="lab-stage">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
          <span class="tag tag-crimson">Vai trò của bạn: ${d.role}</span>
          <span class="tag tag-gold">Tình huống giả định</span>
        </div>
        <h2 style="margin:0 0 0.75rem;font-size:1.45rem;">${d.title}</h2>
        <div class="callout callout-story" style="margin:0 0 1.25rem;">
          <div class="callout-label">Bối cảnh</div>
          <p style="margin:0;font-size:0.94rem;">${d.context}</p>
        </div>

        <h4 style="margin:0 0 0.75rem;font-size:0.95rem;">Bạn sẽ ký quyết định theo phương án nào?</h4>
        ${d.choices.map((c) => `
          <button class="quiz-option ${currentPickId === c.id ? 'correct' : ''}" data-dil-pick="${c.id}">
            <span class="option-letter">${c.id}</span>
            <span>${c.label}</span>
          </button>
        `).join('')}

        ${pickedObj ? `
          <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--border-subtle);">
            <div class="section-kicker">Điểm minh họa tác động</div>
            <div class="grid-2" style="margin:0.75rem 0 1rem;">
              <div class="meter-row">
                <div class="meter-head"><span>Tăng trưởng kinh tế</span><strong>${pickedObj.impacts.economy}/100</strong></div>
                <div class="meter-track"><div class="meter-fill" style="width:${pickedObj.impacts.economy}%;background:#B4842E;"></div></div>
              </div>
              <div class="meter-row">
                <div class="meter-head"><span>Công bằng xã hội</span><strong>${pickedObj.impacts.equity}/100</strong></div>
                <div class="meter-track"><div class="meter-fill" style="width:${pickedObj.impacts.equity}%;background:#1E4E79;"></div></div>
              </div>
              <div class="meter-row">
                <div class="meter-head"><span>Niềm tin của người dân</span><strong>${pickedObj.impacts.trust}/100</strong></div>
                <div class="meter-track"><div class="meter-fill" style="width:${pickedObj.impacts.trust}%;background:#9B1C1C;"></div></div>
              </div>
              <div class="meter-row">
                <div class="meter-head"><span>Tính bền vững</span><strong>${pickedObj.impacts.sustainability}/100</strong></div>
                <div class="meter-track"><div class="meter-fill" style="width:${pickedObj.impacts.sustainability}%;background:#1F6E4A;"></div></div>
              </div>
            </div>
            <div class="callout callout-statesman" style="margin:0;">
              <div class="callout-label">Phân tích phương án</div>
              <p style="margin:0;font-size:0.92rem;">${pickedObj.dialectic}</p>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderFlashcardsTab() {
    const cards = window.TrietHoc.Data.FLASHCARDS;
    const card = cards[cardIdx] || cards[0];
    const masteredMap = window.TrietHoc.Store.state.progress.masteredFlashcards || {};
    const isMastered = !!masteredMap[card.id];
    const masteredCount = Object.keys(masteredMap).length;

    return `
      <div style="text-align:center;margin-bottom:1.1rem;">
        <span class="tag tag-emerald" style="font-size:0.84rem;padding:0.4rem 0.85rem;">Đã thuộc: ${masteredCount} / ${cards.length} thuật ngữ kinh điển</span>
      </div>

      <div class="flashcard-scene">
        <div class="flashcard-inner ${cardFlipped ? 'flipped' : ''}" id="flashcardEl">
          <div class="flashcard-face flashcard-front">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="tag tag-crimson">${card.tag}</span>
              <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-muted);">${cardIdx + 1} / ${cards.length}</span>
            </div>
            <div style="text-align:center;padding:1.5rem 0;">
              <div style="font-size:0.74rem;color:var(--ink-muted);margin-bottom:0.5rem;">Thuật ngữ triết học và chính trị</div>
              <h2 style="font-size:1.8rem;margin:0;color:var(--ink-primary);">${card.term}</h2>
            </div>
            <div style="text-align:center;font-size:0.82rem;color:var(--gold-700);font-weight:600;">Nhấn vào thẻ để xem định nghĩa</div>
          </div>

          <div class="flashcard-face flashcard-back">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="tag tag-gold">Định nghĩa</span>
              <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-muted);">${card.id}</span>
            </div>
            <div style="padding:0.75rem 0;">
              <p style="font-size:1rem;line-height:1.7;margin:0 0 0.85rem;color:var(--ink-primary);">${card.def}</p>
              <div style="font-size:0.84rem;color:var(--crimson-700);font-weight:600;background:var(--bg-surface);padding:0.65rem 0.85rem;border-radius:8px;border-left:3px solid var(--crimson-700);">
                Gợi ý ghi nhớ: ${card.tip}
              </div>
            </div>
            <div style="text-align:center;font-size:0.78rem;color:var(--ink-muted);">Nhấn để lật lại mặt trước</div>
          </div>
        </div>
      </div>

      <div style="display:flex;justify-content:center;align-items:center;gap:0.75rem;flex-wrap:wrap;">
        <button class="btn btn-secondary" id="prevCardBtn">← Thẻ trước</button>
        <button class="btn ${isMastered ? 'btn-gold' : 'btn-primary'}" id="toggleMasterCardBtn">
          ${isMastered ? '✓ Đã thuộc (bỏ đánh dấu)' : 'Đánh dấu đã thuộc (+15 điểm kinh nghiệm)'}
        </button>
        <button class="btn btn-secondary" id="nextCardBtn">Thẻ tiếp →</button>
      </div>
    `;
  }

  function render(container) {
    container.innerHTML = `
      <div class="section-header">
        <div>
          <h1 class="section-title">Luyện tập</h1>
          <p class="section-desc">Ôn kiến thức bằng câu hỏi trắc nghiệm và thẻ thuật ngữ, hoặc thử cân nhắc các phương án trong tình huống giả định.</p>
        </div>
      </div>

      <div class="segmented-nav" role="tablist">
        <button class="seg-btn ${activeTab === 'quiz' ? 'active' : ''}" data-atab="quiz">${ic('award', 15)} Trắc nghiệm (30 câu)</button>
        <button class="seg-btn ${activeTab === 'dilemma' ? 'active' : ''}" data-atab="dilemma">${ic('scale', 15)} Tình huống chính sách</button>
        <button class="seg-btn ${activeTab === 'flashcards' ? 'active' : ''}" data-atab="flashcards">${ic('cards', 15)} Thẻ thuật ngữ</button>
        <button class="seg-btn ${activeTab === 'compass' ? 'active' : ''}" data-atab="compass">${ic('compass', 15)} La bàn tư duy</button>
      </div>

      <div id="arenaBody">
        ${activeTab === 'quiz' ? renderQuizTab() : ''}
        ${activeTab === 'dilemma' ? renderDilemmaTab() : ''}
        ${activeTab === 'flashcards' ? renderFlashcardsTab() : ''}
        ${activeTab === 'compass' ? renderCompassTab() : ''}
      </div>
    `;

    container.querySelectorAll('[data-atab]').forEach((b) => {
      b.addEventListener('click', () => {
        activeTab = b.getAttribute('data-atab');
        render(container);
      });
    });

    // Quiz events
    container.querySelectorAll('[data-quiz-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        startQuiz(b.getAttribute('data-quiz-mode'));
        render(container);
      });
    });
    container.querySelectorAll('[data-q-opt]').forEach((b) => {
      b.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;
        quizSelected = Number(b.getAttribute('data-q-opt'));
        if (quizSelected === quizPool[quizIdx].ans) quizScore += 1;
        render(container);
      });
    });
    const nextQ = container.querySelector('#nextQuizBtn');
    if (nextQ) {
      nextQ.addEventListener('click', () => {
        if (quizIdx + 1 < quizPool.length) {
          quizIdx += 1;
          quizAnswered = false;
          quizSelected = -1;
        } else {
          quizFinished = true;
          quizXpEarned = window.TrietHoc.Store.recordQuizAttempt(quizScore, quizPool.length, quizMode);
        }
        render(container);
      });
    }
    const retryQ = container.querySelector('#retryQuizBtn');
    if (retryQ) {
      retryQ.addEventListener('click', () => {
        startQuiz(quizMode);
        render(container);
      });
    }

    // Dilemma events
    container.querySelectorAll('[data-dil-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        activeDilemmaIdx = Number(b.getAttribute('data-dil-idx'));
        dilemmaPick = null;
        render(container);
      });
    });
    container.querySelectorAll('[data-dil-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        const d = window.TrietHoc.Data.DILEMMAS[activeDilemmaIdx];
        dilemmaPick = b.getAttribute('data-dil-pick');
        window.TrietHoc.Store.saveDilemmaChoice(d.id, dilemmaPick);
        render(container);
      });
    });

    // Flashcard events
    const cardEl = container.querySelector('#flashcardEl');
    if (cardEl) {
      cardEl.addEventListener('click', () => {
        cardFlipped = !cardFlipped;
        cardEl.classList.toggle('flipped', cardFlipped);
      });
    }
    const prevC = container.querySelector('#prevCardBtn');
    if (prevC) {
      prevC.addEventListener('click', () => {
        const len = window.TrietHoc.Data.FLASHCARDS.length;
        cardIdx = (cardIdx - 1 + len) % len;
        cardFlipped = false;
        render(container);
      });
    }
    const nextC = container.querySelector('#nextCardBtn');
    if (nextC) {
      nextC.addEventListener('click', () => {
        const len = window.TrietHoc.Data.FLASHCARDS.length;
        cardIdx = (cardIdx + 1) % len;
        cardFlipped = false;
        render(container);
      });
    }
    const masterBtn = container.querySelector('#toggleMasterCardBtn');
    if (masterBtn) {
      masterBtn.addEventListener('click', () => {
        const card = window.TrietHoc.Data.FLASHCARDS[cardIdx];
        window.TrietHoc.Store.toggleFlashcardMastered(card.id);
        render(container);
      });
    }

    // Compass events
    container.querySelectorAll('[data-compass-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        const q = window.TrietHoc.Data.COMPASS_QUESTIONS[compassIdx];
        const picked = b.getAttribute('data-compass-pick') === 'a' ? q.a : q.b;
        compassScores[picked.axis] += picked.val;
        compassIdx += 1;
        if (compassIdx === window.TrietHoc.Data.COMPASS_QUESTIONS.length) {
          window.TrietHoc.Store.addXp(40);
        }
        render(container);
      });
    });
    const resetComp = container.querySelector('#resetCompassBtn');
    if (resetComp) {
      resetComp.addEventListener('click', () => {
        compassIdx = 0;
        compassScores = { mat: 0, dia: 0 };
        render(container);
      });
    }
  }

  window.TrietHoc.Views.Arena = {
    render,
    setTab(t) { activeTab = t || 'quiz'; }
  };
})();
