window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Data = window.TrietHoc.Data || {};
window.TrietHoc.Views = window.TrietHoc.Views || {};

(function () {
  const essays = [...window.TrietHoc.Data.ESSAYS_PART1, ...window.TrietHoc.Data.ESSAYS_PART2];
  window.TrietHoc.Data.ESSAYS = essays;
  let activeCategory = 'Tất cả';

  function esc(value) {
    return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderCards(items, heading = 'h2') {
    return items.map((essay) => `
      <article class="card essay-card">
        <p class="essay-category">${esc(essay.category)}</p>
        <${heading}><button class="essay-title-button" type="button" data-essay-id="${esc(essay.id)}">${esc(essay.title)}</button></${heading}>
        <p class="essay-card-lead">${esc(essay.lead)}</p>
        <button class="text-button" type="button" data-essay-id="${esc(essay.id)}" aria-label="Đọc bài: ${esc(essay.title)}">Đọc bài viết</button>
      </article>`).join('');
  }

  function renderCatalog(container) {
    const categories = ['Tất cả', 'Tư duy', 'Đời sống', 'Chính trị'];
    const filtered = activeCategory === 'Tất cả' ? essays : essays.filter((essay) => essay.category === activeCategory);
    container.innerHTML = `
      <header class="reference-intro">
        <p class="eyebrow">Đọc và suy ngẫm</p>
        <h1>Triết học và đời sống</h1>
        <p>Một lập luận nghe rất xuôi tai, một điều mình tin đã lâu, một lựa chọn khó xử. Triết học có thể bắt đầu ngay ở những chuyện ấy.</p>
        <p class="reference-note">${essays.length} bài đọc độc lập, có ví dụ và câu hỏi thực hành. Có thể đọc lần lượt hoặc bắt đầu từ vấn đề bạn quan tâm.</p>
      </header>
      <div class="tabs" aria-label="Chủ đề bài viết">
        ${categories.map((category) => `<button class="tab-btn ${activeCategory === category ? 'active' : ''}" type="button" data-essay-category="${category}" aria-pressed="${activeCategory === category}">${category}</button>`).join('')}
      </div>
      <div class="essay-grid">${renderCards(filtered)}</div>`;

    container.querySelectorAll('[data-essay-category]').forEach((button) => button.addEventListener('click', () => {
      activeCategory = button.dataset.essayCategory;
      renderCatalog(container);
      container.querySelector(`[data-essay-category="${activeCategory}"]`).focus({ preventScroll: true });
    }));
  }

  function renderReader(container, essayId) {
    const index = essays.findIndex((essay) => essay.id === essayId);
    const essay = essays[index];
    if (!essay) {
      container.innerHTML = '<h1>Không tìm thấy bài viết</h1><button class="btn btn-secondary" type="button" data-route-to="essays">Về danh sách bài đọc</button>';
      return;
    }
    const lessons = window.TrietHoc.Data.getAllLessons();
    const previous = essays[index - 1];
    const next = essays[index + 1];
    const related = lessons.filter((lesson) => essay.relatedLessons.includes(lesson.id));

    container.innerHTML = `
      <div class="essay-reader-top"><button class="btn btn-secondary btn-sm" type="button" data-route-to="essays">Về danh sách bài đọc</button><span>Bài ${index + 1} trong ${essays.length}</span></div>
      <article class="reader-article essay-reader">
        <header class="reader-header">
          <p class="eyebrow">${esc(essay.category)}</p>
          <h1 class="reader-title">${esc(essay.title)}</h1>
          <p class="reader-lead">${esc(essay.lead)}</p>
        </header>
        <div class="essay-body">
          ${essay.sections.map((section) => `<section><h2>${esc(section.heading)}</h2>${section.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}</section>`).join('')}
        </div>
        <section class="callout callout-story essay-exercise">
          <h2>Thử nghĩ thêm</h2>
          <p>${esc(essay.exercise.question)}</p>
          <ol>${essay.exercise.steps.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>
        </section>
        <section class="essay-sources">
          <h2>Đọc thêm</h2>
          <ul>${essay.sources.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join('')}</ul>
        </section>
        ${related.length ? `<section class="essay-related"><h2>Bài học liên quan</h2>${related.map((lesson) => `<button class="text-button" type="button" data-essay-lesson="${lesson.id}">${esc(lesson.title)}</button>`).join('')}</section>` : ''}
      </article>
      <nav class="essay-reader-nav" aria-label="Đọc bài trước hoặc bài tiếp theo">
        ${previous ? `<button class="btn btn-secondary" type="button" data-essay-id="${previous.id}"><span>Bài trước</span><strong>${esc(previous.title)}</strong></button>` : '<span></span>'}
        ${next ? `<button class="btn btn-secondary" type="button" data-essay-id="${next.id}"><span>Bài tiếp theo</span><strong>${esc(next.title)}</strong></button>` : '<span></span>'}
      </nav>`;

    container.querySelectorAll('[data-essay-lesson]').forEach((button) => button.addEventListener('click', () => {
      window.TrietHoc.Router.go('lesson', { lessonId: button.dataset.essayLesson });
    }));
  }

  window.TrietHoc.Views.Essays = { renderCards, renderCatalog, renderReader };
})();
