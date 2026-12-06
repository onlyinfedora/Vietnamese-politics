/* ==========================================================================
   Module: Lessons Catalog & Rich Editorial Lesson Reader
   ========================================================================== */

window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Views = window.TrietHoc.Views || {};

(function () {
  let activeTrackFilter = 'all';
  let activeLessonId = null;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderLessonsCatalog(container) {
    const tracks = window.TrietHoc.Data.TRACKS;
    const lessons = window.TrietHoc.Data.getAllLessons();
    const completed = window.TrietHoc.Store.state.progress.completedLessons || {};
    const filtered = activeTrackFilter === 'all'
      ? lessons
      : lessons.filter((l) => l.trackId === activeTrackFilter);

    const doneCount = lessons.filter((l) => completed[l.id]).length;

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">Tài liệu tự học</div>
          <h1 class="section-title">Bài học triết học và chính trị</h1>
          <p class="section-desc">${lessons.length} bài về triết học, kinh tế chính trị, hệ thống chính trị Việt Nam và quan hệ quốc tế. Mỗi bài có ví dụ và câu hỏi ôn tập.</p>
        </div>
        <div class="tag tag-crimson" style="font-size:0.84rem;padding:0.45rem 0.9rem;">
          Hoàn thành: ${doneCount}/${lessons.length} bài
        </div>
      </div>

      <div class="tabs" role="tablist">
        <button class="tab-btn ${activeTrackFilter === 'all' ? 'active' : ''}" data-track="all">Tất cả (${lessons.length})</button>
        ${tracks.map((t) => `
          <button class="tab-btn ${activeTrackFilter === t.id ? 'active' : ''}" data-track="${t.id}">${t.number}: ${esc(t.title)}</button>
        `).join('')}
      </div>

      <div class="grid-3">
        ${filtered.map((lesson) => {
          const isDone = !!completed[lesson.id];
          const track = tracks.find((t) => t.id === lesson.trackId);
          return `
            <article class="card card-interactive lesson-card" data-open-lesson="${lesson.id}">
              <div class="lesson-card-top">
                <span class="lesson-code">${esc(lesson.code)}</span>
                ${isDone
                  ? '<span class="tag tag-emerald">Đã hoàn thành</span>'
                  : `<span class="tag tag-gold">+${lesson.xp} điểm</span>`}
              </div>
              <h3 class="lesson-title">${esc(lesson.title)}</h3>
              <p class="lesson-summary">${esc(lesson.summary)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
                <span class="tag">${esc(track ? track.number : '')}</span>
                <span class="tag tag-crimson">${esc(lesson.level)}</span>
              </div>
              <div class="lesson-meta">
                <span>${esc(lesson.duration)}</span>
                <strong style="color:var(--crimson-700);">Đọc bài</strong>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    container.querySelectorAll('[data-track]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTrackFilter = btn.getAttribute('data-track');
        renderLessonsCatalog(container);
      });
    });

    container.querySelectorAll('[data-open-lesson]').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-open-lesson');
        window.TrietHoc.Router.go('lesson', { lessonId: id });
      });
    });
  }

  function renderLessonReader(container, lessonId) {
    const lessons = window.TrietHoc.Data.getAllLessons();
    const idx = lessons.findIndex((l) => l.id === lessonId);
    const lesson = lessons[idx] || lessons[0];
    if (!lesson) return;

    activeLessonId = lesson.id;
    window.TrietHoc.Store.setLastLesson(lesson.id);

    const prevLesson = idx > 0 ? lessons[idx - 1] : null;
    const nextLesson = idx < lessons.length - 1 ? lessons[idx + 1] : null;
    const state = window.TrietHoc.Store.state;
    const isDone = !!state.progress.completedLessons[lesson.id];
    const uniMode = state.universityMode;
    const savedNote = state.notes[lesson.id] || '';
    const track = window.TrietHoc.Data.TRACKS.find((t) => t.id === lesson.trackId);

    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;margin-bottom:1.25rem;">
        <button class="btn btn-secondary btn-sm" id="backToCatalog">Về danh sách bài học</button>
        <div class="lesson-reader-tags">
          <span class="tag tag-gold">${esc(track ? track.number + ' • ' + track.title : '')}</span>
          <span class="tag">${esc(lesson.duration)}</span>
        </div>
      </div>

      <div class="reader-layout">
        <article class="reader-article">
          <header class="reader-header">
            <span class="lesson-code">${esc(lesson.code)} • ${esc(lesson.level)}</span>
            <h1 class="reader-title">${esc(lesson.title)}</h1>
            <p class="reader-lead">${esc(lesson.summary)}</p>
          </header>

          <div class="callout callout-story">
            <div class="callout-label">Ví dụ mở đầu</div>
            <p style="margin:0;">${lesson.storyHook}</p>
          </div>

          <div class="uni-toggle-box">
            <div>
              <strong style="color:var(--crimson-700);font-size:0.92rem;">Đọc chuyên sâu</strong>
              <div style="font-size:0.8rem;color:var(--ink-secondary);">Xem thêm định nghĩa, luận điểm và gợi ý phân tích.</div>
            </div>
            <label class="switch" title="Bật/tắt chế độ Chuyên sâu">
              <input type="checkbox" id="uniModeSwitch" ${uniMode ? 'checked' : ''}>
              <span class="switch-slider"></span>
            </label>
          </div>

          <div class="reader-body">
            ${lesson.coreSections.map((sec) => `
              <h3>${esc(sec.heading)}</h3>
              ${sec.body}
            `).join('')}

            ${lesson.diagramSvg ? `
              <div class="diagram-frame">
                <p class="diagram-scroll-hint">Vuốt hoặc cuộn ngang để xem toàn bộ sơ đồ.</p>
                <div class="diagram-scroll" role="region" tabindex="0" aria-label="Sơ đồ: ${esc(lesson.title)}. Có thể cuộn ngang để xem đầy đủ.">
                  ${lesson.diagramSvg}
                </div>
                <div class="diagram-caption">${esc(lesson.diagramCaption || '')}</div>
              </div>
            ` : ''}

            <div id="uniDeepDiveBox" style="display:${uniMode ? 'block' : 'none'};">
              <div class="callout callout-uni">
                <div class="callout-label">Đọc chuyên sâu</div>
                <p><strong>Định nghĩa và luận điểm:</strong> ${lesson.universityDeepDive.definition}</p>
                <ul>
                  ${lesson.universityDeepDive.keyPoints.map((kp) => `<li>${kp}</li>`).join('')}
                </ul>
                <p style="margin:0;padding-top:0.5rem;border-top:1px dashed var(--crimson-border);"><strong>Gợi ý phân tích:</strong> ${lesson.universityDeepDive.examTip}</p>
              </div>
            </div>

            <div class="callout callout-statesman">
              <div class="callout-label">Liên hệ thực tế</div>
              <p style="margin:0;">${lesson.statesmanCorner}</p>
            </div>

            <!-- Mini Check -->
            <div class="card" style="margin-top:1.75rem;background:var(--bg-canvas);">
              <div class="section-kicker">Kiểm tra hiểu nhanh cuối chương</div>
              <h4 style="margin-top:0.2rem;color:var(--ink-primary);font-size:1rem;">${esc(lesson.miniQuiz.question)}</h4>
              <div id="miniQuizOptions" style="margin-top:0.85rem;">
                ${lesson.miniQuiz.options.map((opt, i) => `
                  <button class="quiz-option" data-mini-opt="${i}">
                    <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                    <span>${esc(opt)}</span>
                  </button>
                `).join('')}
              </div>
              <div id="miniQuizFeedback" style="display:none;margin-top:0.85rem;padding:0.9rem 1rem;border-radius:10px;font-size:0.88rem;"></div>
            </div>
          </div>

          <footer style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--border-subtle);">
            <button class="btn ${isDone ? 'btn-secondary' : 'btn-primary'}" id="toggleCompleteBtn">
              ${isDone ? 'Đã hoàn thành bài học này' : 'Đánh dấu hoàn thành (+' + lesson.xp + ' điểm)'}
            </button>
            <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
              ${prevLesson ? `<button class="btn btn-secondary btn-sm" id="prevLessonBtn">Bài trước: ${esc(prevLesson.code)}</button>` : ''}
              ${nextLesson ? `<button class="btn btn-gold btn-sm" id="nextLessonBtn">Bài tiếp: ${esc(nextLesson.code)}</button>` : ''}
            </div>
          </footer>
        </article>

        <aside class="reader-aside">
          <div class="card">
            <div class="section-kicker">Sổ ghi chú bài giảng</div>
            <h4 style="margin:0.15rem 0 0.5rem;font-family:var(--font-sans);font-size:0.95rem;">Ghi chép riêng của bạn</h4>
            <p style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:0.65rem;">Ghi chú tự lưu. Đăng nhập để đồng bộ ghi chú bài học theo tài khoản.</p>
            <textarea class="note-textarea" id="lessonNoteArea" maxlength="24000" aria-label="Ghi chú bài học" placeholder="Ghi lại câu hỏi, ví dụ hoặc điều bạn muốn nhớ.">${esc(savedNote)}</textarea>
            <div id="noteSaveStatus" role="status" style="font-size:0.74rem;color:var(--ink-muted);margin-top:0.45rem;">${window.TrietHoc.Account.noteStatus(lesson.id)}</div>
          </div>

          <div class="card">
            <div class="section-kicker">Mục lục nhanh</div>
            <div style="display:flex;flex-direction:column;gap:0.35rem;margin-top:0.5rem;">
              ${lessons.map((l) => {
                const active = l.id === lesson.id;
                const done = !!state.progress.completedLessons[l.id];
                return `
                  <button class="btn btn-ghost btn-sm" data-jump-lesson="${l.id}" style="justify-content:flex-start;text-align:left;${active ? 'background:var(--crimson-soft);color:var(--crimson-700);font-weight:700;' : ''}">
                    <span style="font-family:var(--font-mono);font-size:0.72rem;min-width:24px;">${done ? '✓' : l.id}</span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(l.title)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </aside>
      </div>
    `;

    // Wire events
    container.querySelector('#backToCatalog').addEventListener('click', () => {
      window.TrietHoc.Router.go('lessons');
    });

    container.querySelector('#uniModeSwitch').addEventListener('change', (e) => {
      window.TrietHoc.Store.toggleUniversityMode(e.target.checked);
      const box = container.querySelector('#uniDeepDiveBox');
      if (box) box.style.display = e.target.checked ? 'block' : 'none';
    });

    container.querySelectorAll('[data-mini-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.getAttribute('data-mini-opt'));
        const correct = lesson.miniQuiz.correctIndex;
        container.querySelectorAll('[data-mini-opt]').forEach((b, idx2) => {
          b.disabled = true;
          if (idx2 === correct) b.classList.add('correct');
          else if (idx2 === chosen) b.classList.add('wrong');
        });
        const fb = container.querySelector('#miniQuizFeedback');
        fb.style.display = 'block';
        if (chosen === correct) {
          fb.style.background = 'var(--emerald-soft)';
          fb.style.color = 'var(--emerald-600)';
          fb.innerHTML = '<strong>Chính xác.</strong> ' + esc(lesson.miniQuiz.explanation);
          window.TrietHoc.Store.addXp(25);
        } else {
          fb.style.background = 'var(--crimson-soft)';
          fb.style.color = 'var(--crimson-700)';
          fb.innerHTML = '<strong>Chưa chính xác!</strong> ' + esc(lesson.miniQuiz.explanation);
        }
      });
    });

    container.querySelector('#toggleCompleteBtn').addEventListener('click', () => {
      window.TrietHoc.Store.toggleLessonComplete(lesson.id, lesson.xp);
      renderLessonReader(container, lesson.id);
    });

    if (prevLesson) {
      container.querySelector('#prevLessonBtn').addEventListener('click', () => {
        window.TrietHoc.Router.go('lesson', { lessonId: prevLesson.id });
      });
    }
    if (nextLesson) {
      container.querySelector('#nextLessonBtn').addEventListener('click', () => {
        window.TrietHoc.Router.go('lesson', { lessonId: nextLesson.id });
      });
    }

    container.querySelectorAll('[data-jump-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.TrietHoc.Router.go('lesson', { lessonId: btn.getAttribute('data-jump-lesson') });
      });
    });

    const noteArea = container.querySelector('#lessonNoteArea');
    const noteStatus = container.querySelector('#noteSaveStatus');
    noteArea.addEventListener('input', () => {
      const saved = window.TrietHoc.Store.saveNote(lesson.id, noteArea.value);
      if (!saved) {
        noteStatus.textContent = 'Không lưu được trên trình duyệt này.';
        return;
      }
      window.TrietHoc.Account.scheduleNotes();
      noteStatus.textContent = window.TrietHoc.Account.noteStatus(lesson.id);
    });
  }

  window.TrietHoc.Views.Lessons = {
    renderCatalog: renderLessonsCatalog,
    renderReader: renderLessonReader,
    setTrackFilter(trackId) { activeTrackFilter = trackId || 'all'; },
    getActiveLessonId() { return activeLessonId; }
  };
})();
