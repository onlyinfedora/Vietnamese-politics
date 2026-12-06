window.TrietHoc = window.TrietHoc || {};

(function () {
  let currentRoute = 'dashboard';
  let currentParams = {};
  const store = window.TrietHoc.Store;
  const account = window.TrietHoc.Account;
  const views = window.TrietHoc.Views;

  function esc(value) {
    return String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showToast(message) {
    const element = document.createElement('div');
    element.className = 'toast';
    element.textContent = message;
    document.getElementById('toastContainer').appendChild(element);
    setTimeout(() => element.remove(), 3500);
  }
  window.TrietHoc.Toast = showToast;

  function renderDashboard(container) {
    const lessons = window.TrietHoc.Data.getAllLessons();
    const last = lessons.find((lesson) => lesson.id === store.state.progress.lastLessonId) || lessons[0];
    const completed = lessons.filter((lesson) => store.state.progress.completedLessons[lesson.id]).length;

    container.innerHTML = `
      <section class="home-hero">
        <div class="home-hero-copy">
          <p class="eyebrow">Chính trị Việt Nam</p>
          <h1>Hiểu chính trị từ những điều căn bản</h1>
          <p>Tìm hiểu hệ thống chính trị, Hiến pháp, kinh tế và những tư tưởng giúp ta nhìn rõ hơn đời sống xã hội. Mỗi chủ đề đều có tài liệu để đọc và đối chiếu.</p>
          <div class="home-hero-actions">
            <button class="btn btn-primary" id="heroContinueBtn" type="button">Tiếp tục học</button>
            <button class="btn btn-secondary" data-route-to="references" type="button">Xem tài liệu tham khảo</button>
          </div>
          <p class="home-progress">Đã hoàn thành ${completed} trên ${lessons.length} bài học</p>
        </div>
        <div class="home-hero-side">
          <div class="home-hero-card">
            <span>Gợi ý tìm hiểu</span>
            <p>Hiến pháp quy định như thế nào về quyền và nghĩa vụ của công dân?</p>
            <button class="btn btn-hero-glass btn-sm" type="button" data-route-to="vn-law">Tìm hiểu Hiến pháp</button>
          </div>
        </div>
      </section>

      <section class="home-section">
        <div class="home-section-heading"><div><p class="eyebrow">Tìm hiểu theo chủ đề</p><h2>Chính trị và đời sống</h2></div><p>Bắt đầu từ những vấn đề gần với thực tế Việt Nam.</p></div>
        <div class="home-topics">
          <button class="home-topic" type="button" data-route-to="vn-party"><span>01</span><h3>Đảng và hệ thống chính trị</h3><p>Tổ chức, nguyên tắc và các mốc phát triển của Đảng.</p><strong>Đọc chuyên đề</strong></button>
          <button class="home-topic" type="button" data-route-to="vn-law"><span>02</span><h3>Hiến pháp và pháp luật</h3><p>Quyền công dân, tổ chức nhà nước và hệ thống pháp luật.</p><strong>Đọc chuyên đề</strong></button>
          <button class="home-topic" type="button" data-route-to="vn-economy"><span>03</span><h3>Kinh tế Việt Nam</h3><p>Đổi mới, định hướng phát triển và các vùng kinh tế.</p><strong>Đọc chuyên đề</strong></button>
        </div>
      </section>

      <section class="home-section home-feature">
        <div>
          <p class="eyebrow">Từ văn kiện đến bài học</p>
          <h2>Nhìn lại những thay đổi gần đây</h2>
          <p>Hiến pháp năm 2013 được sửa đổi, bổ sung một số điều vào năm 2025. Nghị quyết Đại hội XIV năm 2026 tiếp tục đề ra các mục tiêu phát triển đến năm 2030 và tầm nhìn năm 2045.</p>
          <button class="text-button" type="button" data-route-to="references">Đọc văn kiện và nguồn tham khảo</button>
          <figure class="home-feature-photo">
            <img src="assets/images/tu-lieu/nha-quoc-hoi.jpg" alt="Tòa nhà Quốc hội Việt Nam tại Hà Nội" loading="lazy">
            <figcaption>Tòa nhà Quốc hội Việt Nam tại Hà Nội.</figcaption>
          </figure>
        </div>
        <div class="home-reading-list">
          <a href="https://baochinhphu.vn/nghi-quyet-sua-doi-bo-sung-mot-so-dieu-cua-hien-phap-nuoc-cong-hoa-xa-hoi-chu-nghia-viet-nam-102250616182817701.htm" target="_blank" rel="noopener noreferrer"><span>16.06.2025</span><strong>Sửa đổi, bổ sung một số điều của Hiến pháp</strong><small>Báo Chính phủ</small></a>
          <a href="https://baochinhphu.vn/toan-van-nghi-quyet-dai-hoi-dai-bieu-toan-quoc-lan-thu-xiv-cua-dang-102260206211344712.htm" target="_blank" rel="noopener noreferrer"><span>06.02.2026</span><strong>Nghị quyết Đại hội đại biểu toàn quốc lần thứ XIV</strong><small>Báo Chính phủ</small></a>
        </div>
      </section>

      <section class="home-section">
        <div class="home-section-heading"><div><p class="eyebrow">Triết học và đời sống</p><h2>Bắt đầu từ những chuyện thường ngày</h2></div><button class="btn btn-secondary btn-sm" type="button" data-route-to="essays">Xem tất cả bài đọc</button></div>
        <div class="essay-grid essay-preview">${views.Essays.renderCards(window.TrietHoc.Data.ESSAYS.slice(0, 3), 'h3')}</div>
      </section>

      <section class="home-section">
        <div class="home-section-heading"><div><p class="eyebrow">Dành thời gian tìm hiểu</p><h2>Học theo cách của bạn</h2></div></div>
        <div class="home-tools">
          <button class="home-tool" type="button" data-route-to="lessons"><h3>Bài giảng</h3><p>Đọc từng bài, ghi chú và theo dõi tiến độ.</p><strong>Xem bài giảng</strong></button>
          <button class="home-tool" type="button" data-route-to="timeline"><h3>Danh nhân và triết gia</h3><p>Tìm hiểu con người, tác phẩm và bối cảnh lịch sử.</p><strong>Xem danh nhân</strong></button>
          <button class="home-tool" type="button" data-route-to="arena"><h3>Ôn tập</h3><p>Thử câu hỏi và vận dụng kiến thức vào tình huống.</p><strong>Bắt đầu ôn tập</strong></button>
        </div>
      </section>
      <footer class="home-footer">Trang tự học độc lập. Tài liệu tham khảo không thay thế văn bản gốc hoặc chương trình đào tạo chính thức.</footer>`;
    container.querySelector('#heroContinueBtn').addEventListener('click', () => Router.go('lesson', { lessonId: last.id }));
  }

  const BREADCRUMBS = {
    dashboard: 'Trang chủ',
    'vn-party': 'Đảng và hệ thống chính trị',
    'vn-law': 'Hiến pháp và pháp luật',
    'vn-economy': 'Kinh tế Việt Nam',
    references: 'Văn kiện và tài liệu',
    lessons: 'Bài giảng',
    lesson: 'Bài học',
    essays: 'Triết học và đời sống',
    essay: 'Bài đọc',
    labs: 'Aristotle và thế giới',
    graph: 'Bản đồ khái niệm',
    timeline: 'Danh nhân và triết gia',
    arena: 'Ôn tập và tình huống',
    agora: 'Nhật ký và lập luận'
  };

  function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('open');
    document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'false');
  }

  const Router = {
    go(route, params) {
      currentRoute = route;
      currentParams = params || {};
      closeSidebar();
      this.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    render() {
      const route = currentRoute;
      document.querySelectorAll('.nav-item[data-route]').forEach((button) => {
        button.classList.toggle('active', button.dataset.route === (route === 'lesson' ? 'lessons' : route === 'essay' ? 'essays' : route));
      });
      const lesson = route === 'lesson' && window.TrietHoc.Data.getAllLessons().find((item) => item.id === currentParams.lessonId);
      const essay = route === 'essay' && window.TrietHoc.Data.ESSAYS.find((item) => item.id === currentParams.essayId);
      document.getElementById('topbarBreadcrumb').textContent = lesson ? lesson.title : essay ? essay.title : BREADCRUMBS[route] || 'Chính trị Việt Nam';
      const root = document.getElementById('pageContent');
      if (route === 'dashboard') renderDashboard(root);
      else if (route === 'vn-party') views.VnPortal.renderParty(root);
      else if (route === 'vn-law') views.VnPortal.renderLaw(root);
      else if (route === 'vn-economy') views.VnPortal.renderEconomy(root);
      else if (route === 'references') views.References.render(root);
      else if (route === 'lessons') views.Lessons.renderCatalog(root);
      else if (route === 'lesson') views.Lessons.renderReader(root, currentParams.lessonId);
      else if (route === 'essays') views.Essays.renderCatalog(root);
      else if (route === 'essay') views.Essays.renderReader(root, currentParams.essayId);
      else if (route === 'labs') views.Labs.render(root);
      else if (route === 'graph') views.Graph.render(root);
      else if (route === 'timeline') views.Timeline.render(root);
      else if (route === 'arena') views.Arena.render(root);
      else if (route === 'agora') views.Agora.render(root);
      updateSidebar();
    },
    refresh() { this.render(); }
  };
  window.TrietHoc.Router = Router;

  function updateSidebar() {
    const state = store.state;
    const lessons = window.TrietHoc.Data.getAllLessons();
    const completed = lessons.filter((lesson) => state.progress.completedLessons[lesson.id]).length;
    document.getElementById('sidebarLearnerName').textContent = state.profile.displayName;
    document.getElementById('sidebarXpFill').style.width = (lessons.length ? completed / lessons.length * 100 : 0) + '%';
    document.getElementById('sidebarXpText').textContent = (state.progress.xp || 0) + ' điểm';
    document.getElementById('sidebarStreakText').textContent = (state.progress.streak || 1) + ' ngày liên tiếp';
    document.getElementById('navLessonBadge').textContent = completed + '/' + lessons.length;
    document.getElementById('accountBtn').textContent = account.user ? 'Tài khoản' : 'Đăng nhập';
    const theme = document.getElementById('themeToggleBtn');
    theme.innerHTML = window.TrietHoc.Icons.svg(state.theme === 'dark' ? 'sun' : 'moon', 17);
    theme.title = state.theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối';
  }

  function updateNotes() {
    if (currentRoute !== 'lesson') return;
    const area = document.getElementById('lessonNoteArea');
    const status = document.getElementById('noteSaveStatus');
    const lessonId = views.Lessons.getActiveLessonId();
    const text = store.state.notes[lessonId] || '';
    if (area && area.value !== text) area.value = text;
    if (status) status.textContent = account.noteStatus(lessonId);
  }

  function openSearch() {
    const modal = document.getElementById('genericModal');
    const body = document.getElementById('genericModalBody');
    body.innerHTML = '<div class="modal-header"><input class="form-input" id="paletteInput" type="search" placeholder="Tìm bài viết, bài giảng, khái niệm, danh nhân" aria-label="Từ khóa tìm kiếm"><button class="icon-btn" id="closePaletteBtn" type="button" aria-label="Đóng">×</button></div><div id="paletteResults"></div>';
    modal.classList.add('open');
    const input = body.querySelector('#paletteInput');
    const results = body.querySelector('#paletteResults');
    body.querySelector('#closePaletteBtn').addEventListener('click', () => modal.classList.remove('open'));

    const items = [
      ...window.TrietHoc.Data.ESSAYS.map((essay) => ({
        label: essay.title,
        type: 'Bài viết',
        keywords: `${essay.title} ${essay.category} ${essay.lead} ${essay.sections.map((section) => `${section.heading} ${section.paragraphs.join(' ')}`).join(' ')}`.toLocaleLowerCase('vi'),
        action: () => Router.go('essay', { essayId: essay.id })
      })),
      ...window.TrietHoc.Data.getAllLessons().map((lesson) => ({ label: lesson.title, type: 'Bài giảng', action: () => Router.go('lesson', { lessonId: lesson.id }) })),
      ...window.TrietHoc.Data.REFERENCES.map((item) => ({ label: item.title, type: 'Văn kiện', action: () => Router.go('references') })),
      ...window.TrietHoc.Data.THINKERS.map((thinker) => ({ label: thinker.name, type: 'Danh nhân', action: () => { Router.go('timeline'); views.Timeline.openThinkerModal(thinker); } })),
      ...window.TrietHoc.Data.KNOWLEDGE_GRAPH.nodes.map((node) => ({ label: node.label, type: 'Khái niệm', action: () => Router.go('graph') }))
    ];

    function search() {
      const query = input.value.trim().toLocaleLowerCase('vi');
      const matches = items.filter((item) => !query || (item.keywords || item.label.toLocaleLowerCase('vi')).includes(query)).slice(0, 12);
      results.innerHTML = matches.length ? matches.map((item, index) => `<button class="search-result-item" type="button" data-index="${index}"><span>${esc(item.label)}</span><span class="tag">${item.type}</span></button>`).join('') : '<p>Không tìm thấy kết quả phù hợp.</p>';
      results.querySelectorAll('[data-index]').forEach((button) => button.addEventListener('click', () => {
        modal.classList.remove('open');
        matches[Number(button.dataset.index)].action();
      }));
    }
    input.addEventListener('input', search);
    search();
    input.focus();
  }

  function initResizer() {
    const handle = document.getElementById('sidebarResizer');
    const root = document.documentElement;
    const key = 'chinhtri_sidebar_width';
    let preferred = 280;
    try { preferred = Number(localStorage.getItem(key)) || preferred; } catch { /* Chỉ giữ trong phiên. */ }
    const min = 220;
    const maxWidth = () => Math.min(400, Math.max(min, window.innerWidth - 400));
    function setWidth(width, save) {
      const next = Math.max(min, Math.min(maxWidth(), Math.round(width)));
      root.style.setProperty('--sidebar-width', next + 'px');
      handle.setAttribute('aria-valuemin', min);
      handle.setAttribute('aria-valuemax', maxWidth());
      handle.setAttribute('aria-valuenow', next);
      if (save) {
        preferred = next;
        try { localStorage.setItem(key, String(next)); } catch { /* Chỉ giữ trong phiên. */ }
      }
    }
    setWidth(preferred, false);
    handle.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      handle.setPointerCapture(event.pointerId);
      root.classList.add('resizing-sidebar');
    });
    handle.addEventListener('pointermove', (event) => {
      if (handle.hasPointerCapture(event.pointerId)) setWidth(event.clientX, true);
    });
    handle.addEventListener('pointerup', (event) => {
      if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
      root.classList.remove('resizing-sidebar');
    });
    handle.addEventListener('lostpointercapture', () => root.classList.remove('resizing-sidebar'));
    handle.addEventListener('keydown', (event) => {
      const current = Number(handle.getAttribute('aria-valuenow'));
      const step = event.shiftKey ? 40 : 10;
      if (event.key === 'ArrowLeft') setWidth(current - step, true);
      else if (event.key === 'ArrowRight') setWidth(current + step, true);
      else if (event.key === 'Home') setWidth(min, true);
      else if (event.key === 'End') setWidth(maxWidth(), true);
      else return;
      event.preventDefault();
    });
    window.addEventListener('resize', () => setWidth(preferred, false));
  }

  document.addEventListener('DOMContentLoaded', () => {
    store.init();
    store.subscribe(updateSidebar);
    initResizer();
    document.querySelectorAll('.nav-item[data-route]').forEach((button) => button.addEventListener('click', () => Router.go(button.dataset.route)));
    document.getElementById('pageContent').addEventListener('click', (event) => {
      const essay = event.target.closest('[data-essay-id]');
      if (essay) {
        Router.go('essay', { essayId: essay.dataset.essayId });
        return;
      }
      const target = event.target.closest('[data-route-to]');
      if (target) Router.go(target.dataset.routeTo);
    });
    document.getElementById('mobileMenuBtn').addEventListener('click', (event) => {
      const open = document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('sidebarBackdrop').classList.toggle('open', open);
      event.currentTarget.setAttribute('aria-expanded', String(open));
    });
    document.getElementById('sidebarBackdrop').addEventListener('click', closeSidebar);
    document.getElementById('themeToggleBtn').addEventListener('click', () => store.toggleTheme());
    document.getElementById('learnerCardBtn').addEventListener('click', () => views.Account.open('profile'));
    document.getElementById('accountBtn').addEventListener('click', () => views.Account.open());
    document.getElementById('searchTriggerBtn').addEventListener('click', openSearch);
    document.getElementById('genericModal').addEventListener('click', (event) => {
      if (event.target.id === 'genericModal') event.currentTarget.classList.remove('open');
    });
    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openSearch();
      } else if (event.key === 'Escape') {
        document.getElementById('genericModal').classList.remove('open');
        closeSidebar();
      }
    });
    const progressFill = document.getElementById('readingProgressFill');
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      progressFill.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%';
    }, { passive: true });
    Router.go('dashboard');
    account.init((changed) => {
      if (changed) Router.render();
      else updateSidebar();
      views.Account.refresh();
      updateNotes();
    }, updateNotes);
  });
})();
